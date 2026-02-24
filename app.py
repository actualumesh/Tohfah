from flask import Flask, request, jsonify, send_file, Response
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
import os
import random
import string
import html
import secrets
from urllib.parse import quote_plus
from sqlalchemy.engine.url import make_url
from sqlalchemy import inspect, text
from dotenv import load_dotenv
import pymysql

load_dotenv()


def get_database_uri():
    """Build SQLAlchemy DB URI from env, defaulting to local MySQL."""
    database_url = os.getenv('DATABASE_URL')
    if database_url:
        return database_url

    mysql_user = os.getenv('MYSQL_USER', 'root')
    mysql_password = quote_plus(os.getenv('MYSQL_PASSWORD', 'tohfah'))
    mysql_host = os.getenv('MYSQL_HOST', 'localhost')
    mysql_port = os.getenv('MYSQL_PORT', '3306')
    mysql_db = os.getenv('MYSQL_DB', 'tohfah')
    return f'mysql+pymysql://{mysql_user}:{mysql_password}@{mysql_host}:{mysql_port}/{mysql_db}'


def ensure_mysql_database_exists(database_uri):
    """Ensure the target MySQL database exists on local/server instance."""
    parsed_uri = make_url(database_uri)
    if not parsed_uri.drivername.startswith('mysql'):
        return

    db_name = parsed_uri.database
    if not db_name:
        raise RuntimeError('No database name found in SQLALCHEMY_DATABASE_URI.')

    connection = pymysql.connect(
        host=parsed_uri.host or 'localhost',
        port=int(parsed_uri.port or 3306),
        user=parsed_uri.username,
        password=parsed_uri.password,
        charset='utf8mb4',
        autocommit=True
    )

    try:
        with connection.cursor() as cursor:
            cursor.execute(
                f"CREATE DATABASE IF NOT EXISTS `{db_name}` "
                "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
            )
    finally:
        connection.close()

# Initialize Flask app
app = Flask(__name__, static_folder='.', static_url_path='')
app.config['SECRET_KEY'] = 'tohfah_secret_key_2024'

# MySQL Database URI configuration
app.config['SQLALCHEMY_DATABASE_URI'] = get_database_uri()
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SQLALCHEMY_ECHO'] = False

# Make sure target MySQL schema exists before using SQLAlchemy models/tables.
ensure_mysql_database_exists(app.config['SQLALCHEMY_DATABASE_URI'])

# Initialize CORS
CORS(app)

# Initialize the database
db = SQLAlchemy(app)

# Occasion coverage configuration
TARGET_OCCASIONS = [
    'birthday',
    'anniversary',
    'diwali',
    'holi',
    'rakhi',
    'eid',
    'christmas',
    'wedding',
    'baby',
    'valentines_day',
    'navratri',
    'ganesh_chaturthi'
]
MIN_PRODUCTS_PER_OCCASION = 12

# ==================== Database Models ====================

# User Model (Customers)
class User(db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    password = db.Column(db.String(150), nullable=False)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    
    # Relationships
    orders = db.relationship('Order', backref='user', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'phone': self.phone,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }



class UserDetail(db.Model):
    __tablename__ = 'user_details'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), unique=True, nullable=False)
    full_name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    password = db.Column(db.String(150), nullable=False)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    updated_at = db.Column(db.DateTime, default=db.func.current_timestamp(), onupdate=db.func.current_timestamp())
    last_login_at = db.Column(db.DateTime)
    profile_image = db.Column(db.Text)

    user = db.relationship('User', backref=db.backref('detail', uselist=False, cascade='all, delete-orphan'))

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'full_name': self.full_name,
            'email': self.email,
            'phone': self.phone,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None,
            'last_login_at': self.last_login_at.isoformat() if self.last_login_at else None,
            'profile_image': self.profile_image
        }


class UserSession(db.Model):
    __tablename__ = 'user_sessions'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    session_token = db.Column(db.String(128), unique=True, nullable=False, index=True)
    is_active = db.Column(db.Boolean, default=True, nullable=False)
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    last_seen_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    ended_at = db.Column(db.DateTime)

    user = db.relationship('User', backref='sessions')



# Product Model (Gifts)
class Product(db.Model):
    __tablename__ = 'products'
    
    id = db.Column(db.String(10), primary_key=True)  # e.g., 'f1', 's1', etc.
    name = db.Column(db.String(200), nullable=False)
    description = db.Column(db.String(500))
    price = db.Column(db.Integer, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    emoji = db.Column(db.String(10))
    occasions = db.Column(db.JSON)  # Store as JSON array
    gender = db.Column(db.String(20))
    age_groups = db.Column(db.JSON)  # Store as JSON array
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    
    # Relationships
    order_items = db.relationship('OrderItem', backref='product', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'price': self.price,
            'category': self.category,
            'emoji': self.emoji,
            'image_url': f'/assets/product-image/{self.id}.svg',
            'occasions': self.occasions,
            'gender': self.gender,
            'age_groups': self.age_groups
        }


def build_product_svg(product):
    """Generate a deterministic SVG artwork per product."""
    category_palettes = {
        'flowers': ('#f97316', '#ec4899'),
        'sweets': ('#f59e0b', '#ef4444'),
        'cakes': ('#fb7185', '#c026d3'),
        'electronics': ('#0ea5e9', '#6366f1'),
        'fashion': ('#8b5cf6', '#ec4899'),
        'personalized': ('#14b8a6', '#3b82f6'),
        'hampers': ('#f59e0b', '#7c3aed')
    }
    start, end = category_palettes.get(product.category, ('#64748b', '#0f172a'))
    name = html.escape(product.name or 'Product')
    description = html.escape((product.description or 'Curated gifting').strip())
    category = html.escape((product.category or 'gift').title())

    # Keep text lengths bounded to avoid overflow in artwork.
    if len(name) > 30:
        name = f'{name[:27]}...'
    if len(description) > 42:
        description = f'{description[:39]}...'

    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600" role="img" aria-label="{name}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{start}"/>
      <stop offset="100%" stop-color="{end}"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#000000" flood-opacity="0.25"/>
    </filter>
  </defs>
  <rect width="800" height="600" fill="url(#bg)"/>
  <circle cx="680" cy="120" r="120" fill="#ffffff22"/>
  <circle cx="130" cy="520" r="160" fill="#ffffff1a"/>
  <rect x="80" y="120" width="640" height="360" rx="28" fill="#ffffffee" filter="url(#shadow)"/>
  <text x="120" y="220" font-family="Inter, Arial, sans-serif" font-size="26" fill="#334155" letter-spacing="2">{category}</text>
  <text x="120" y="290" font-family="Playfair Display, Georgia, serif" font-size="46" fill="#0f172a">{name}</text>
  <text x="120" y="350" font-family="Inter, Arial, sans-serif" font-size="28" fill="#475569">{description}</text>
  <text x="120" y="420" font-family="Inter, Arial, sans-serif" font-size="28" fill="#0f172a">Rs {product.price:,}</text>
</svg>'''


# Order Model
class Order(db.Model):
    __tablename__ = 'orders'
    
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.String(50), unique=True, nullable=False)  # e.g., 'TOHABC123'
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)  # Optional for guest checkout
    
    # Recipient Details
    recipient_name = db.Column(db.String(150), nullable=False)
    recipient_phone = db.Column(db.String(20), nullable=False)
    recipient_address = db.Column(db.Text, nullable=False)
    recipient_city = db.Column(db.String(100), nullable=False)
    recipient_state = db.Column(db.String(100), nullable=False)
    recipient_pincode = db.Column(db.String(10), nullable=False)
    
    # Sender Details
    sender_name = db.Column(db.String(150), nullable=False)
    sender_email = db.Column(db.String(150), nullable=False)
    
    # Order Details
    gift_message = db.Column(db.Text)
    occasion = db.Column(db.String(100))
    payment_method = db.Column(db.String(20), nullable=False)
    total_amount = db.Column(db.Integer, nullable=False)
    status = db.Column(db.String(50), default='Processing')
    
    created_at = db.Column(db.DateTime, default=db.func.current_timestamp())
    
    # Relationships
    order_items = db.relationship('OrderItem', backref='order', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'order_id': self.order_id,
            'user_id': self.user_id,
            'recipient_name': self.recipient_name,
            'recipient_phone': self.recipient_phone,
            'recipient_address': self.recipient_address,
            'recipient_city': self.recipient_city,
            'recipient_state': self.recipient_state,
            'recipient_pincode': self.recipient_pincode,
            'sender_name': self.sender_name,
            'sender_email': self.sender_email,
            'gift_message': self.gift_message,
            'occasion': self.occasion,
            'payment_method': self.payment_method,
            'total_amount': self.total_amount,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'items': [item.to_dict() for item in self.order_items]
        }


# Order Item Model
class OrderItem(db.Model):
    __tablename__ = 'order_items'
    
    id = db.Column(db.Integer, primary_key=True)
    order_id = db.Column(db.Integer, db.ForeignKey('orders.id'), nullable=False)
    product_id = db.Column(db.String(10), db.ForeignKey('products.id'), nullable=False)
    quantity = db.Column(db.Integer, nullable=False, default=1)
    price_at_time = db.Column(db.Integer, nullable=False)  # Price when order was placed
    
    def to_dict(self):
        return {
            'id': self.id,
            'order_id': self.order_id,
            'product_id': self.product_id,
            'product_name': self.product.name if self.product else None,
            'quantity': self.quantity,
            'price_at_time': self.price_at_time
        }


# ==================== API Routes ====================

# Home route - serve the frontend
@app.route('/')
def index():
    return app.send_static_file('tohfah.html')


@app.route('/login')
def login_page():
    return app.send_static_file('login.html')


@app.route('/register')
def register_page():
    return app.send_static_file('register.html')


@app.route('/assets/logo')
def logo():
    """Serve brand logo from sibling Images directory."""
    logo_path = os.path.join(
        os.path.dirname(os.path.abspath(__file__)),
        '..',
        'Images',
        'tohfah.png'
    )

    if not os.path.exists(logo_path):
        return jsonify({'error': 'Logo file not found'}), 404

    return send_file(logo_path, mimetype='image/png')


@app.route('/assets/product-image/<product_id>.svg')
def product_image(product_id):
    """Serve generated product artwork for each product."""
    product = Product.query.get(product_id)
    if not product:
        return jsonify({'error': 'Product not found'}), 404

    svg = build_product_svg(product)
    return Response(svg, mimetype='image/svg+xml')




def get_active_session_from_request():
    # Resolve currently active session token from Authorization header or JSON body.
    auth_header = request.headers.get('Authorization', '').strip()
    token = ''
    if auth_header.lower().startswith('bearer '):
        token = auth_header[7:].strip()

    if not token:
        payload = request.get_json(silent=True) or {}
        token = (payload.get('session_token') or '').strip()

    if not token:
        return None

    return UserSession.query.filter_by(session_token=token, is_active=True).first()

# ==================== User Routes ====================

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.get_json() or {}

    required_fields = ['name', 'email', 'phone', 'password']
    missing = [field for field in required_fields if not (data.get(field) or '').strip()]
    if missing:
        return jsonify({'success': False, 'message': f"Missing required fields: {', '.join(missing)}"}), 400

    email = data['email'].strip().lower()

    # Check if user already exists
    existing_user = User.query.filter_by(email=email).first()
    if existing_user:
        return jsonify({'success': False, 'message': 'Email already exists!'}), 400

    # Create new user
    new_user = User(
        name=data['name'].strip(),
        email=email,
        phone=data['phone'].strip(),
        password=data['password']
    )

    db.session.add(new_user)
    db.session.flush()

    details = UserDetail(
        user_id=new_user.id,
        full_name=new_user.name,
        email=new_user.email,
        phone=new_user.phone,
        password=new_user.password
    )
    db.session.add(details)
    db.session.commit()

    return jsonify({'success': True, 'message': 'User registered successfully!', 'user': new_user.to_dict()})


@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    email = (data.get('email') or '').strip().lower()
    password = (data.get('password') or '').strip()

    if not email or not password:
        return jsonify({'success': False, 'message': 'Email and password are required'}), 400

    user = User.query.filter_by(email=email).first()

    if not user or user.password != password:
        return jsonify({'success': False, 'message': 'Invalid email or password!'}), 401

    # Enforce exactly one active login globally at a time.
    active_sessions = UserSession.query.filter_by(is_active=True).all()
    for session in active_sessions:
        session.is_active = False
        session.ended_at = db.func.current_timestamp()

    session_token = secrets.token_urlsafe(48)
    new_session = UserSession(
        user_id=user.id,
        session_token=session_token,
        is_active=True,
        last_seen_at=db.func.current_timestamp()
    )
    db.session.add(new_session)

    details = UserDetail.query.filter_by(user_id=user.id).first()
    if not details:
        details = UserDetail(
            user_id=user.id,
            full_name=user.name,
            email=user.email,
            phone=user.phone,
            password=user.password,
            profile_image=None
        )
        db.session.add(details)
    details.last_login_at = db.func.current_timestamp()

    db.session.commit()

    return jsonify({
        'success': True,
        'message': 'Login successful!',
        'user': user.to_dict(),
        'session_token': session_token
    })


@app.route('/api/logout', methods=['POST'])
def logout():
    session = get_active_session_from_request()
    if not session:
        return jsonify({'success': False, 'message': 'No active session found'}), 401

    session.is_active = False
    session.ended_at = db.func.current_timestamp()
    db.session.commit()

    return jsonify({'success': True, 'message': 'Logged out successfully'})


@app.route('/api/session/validate', methods=['POST'])
def validate_session():
    session = get_active_session_from_request()
    if not session:
        return jsonify({'success': False, 'valid': False, 'message': 'Session expired'}), 401

    session.last_seen_at = db.func.current_timestamp()
    db.session.commit()

    return jsonify({
        'success': True,
        'valid': True,
        'user': session.user.to_dict()
    })



@app.route('/api/profile', methods=['GET'])
def get_profile():
    session = get_active_session_from_request()
    if not session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401

    user = session.user
    details = UserDetail.query.filter_by(user_id=user.id).first()

    if not details:
        details = UserDetail(
            user_id=user.id,
            full_name=user.name,
            email=user.email,
            phone=user.phone,
            password=user.password,
            profile_image=None
        )
        db.session.add(details)
        db.session.commit()

    return jsonify({
        'success': True,
        'user': user.to_dict(),
        'profile': details.to_dict()
    })


@app.route('/api/profile', methods=['PUT'])
def update_profile():
    session = get_active_session_from_request()
    if not session:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401

    user = session.user
    details = UserDetail.query.filter_by(user_id=user.id).first()
    if not details:
        details = UserDetail(
            user_id=user.id,
            full_name=user.name,
            email=user.email,
            phone=user.phone,
            password=user.password,
            profile_image=None
        )
        db.session.add(details)

    data = request.get_json() or {}

    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip().lower()
    phone = (data.get('phone') or '').strip()
    password = (data.get('password') or '')
    profile_image = data.get('profile_image', None)

    if not name or not email or not phone:
        return jsonify({'success': False, 'message': 'Name, email and phone are required'}), 400

    existing_user = User.query.filter(User.email == email, User.id != user.id).first()
    if existing_user:
        return jsonify({'success': False, 'message': 'Email already in use by another account'}), 400

    if profile_image is not None:
        if profile_image and (not isinstance(profile_image, str) or not profile_image.startswith('data:image/')):
            return jsonify({'success': False, 'message': 'Invalid profile image format'}), 400
        if isinstance(profile_image, str) and len(profile_image) > 900000:
            return jsonify({'success': False, 'message': 'Profile image is too large'}), 400

    user.name = name
    user.email = email
    user.phone = phone

    details.full_name = name
    details.email = email
    details.phone = phone

    if password:
        user.password = password
        details.password = password

    if profile_image is not None:
        details.profile_image = profile_image or None

    db.session.commit()

    return jsonify({
        'success': True,
        'message': 'Profile updated successfully',
        'user': user.to_dict(),
        'profile': details.to_dict()
    })


# ==================== Product Routes ====================

@app.route('/api/products', methods=['GET'])
def get_products():
    products = Product.query.all()
    return jsonify([p.to_dict() for p in products])


@app.route('/api/products/<category>', methods=['GET'])
def get_products_by_category(category):
    products = Product.query.filter_by(category=category).all()
    return jsonify([p.to_dict() for p in products])


@app.route('/api/products/id/<product_id>', methods=['GET'])
def get_product_by_id(product_id):
    product = Product.query.get(product_id)
    if product:
        return jsonify(product.to_dict())
    return jsonify({'message': 'Product not found'}), 404


# ==================== Order Routes ====================

@app.route('/api/orders', methods=['GET'])
def get_orders():
    orders = Order.query.order_by(Order.created_at.desc()).all()
    return jsonify([o.to_dict() for o in orders])


@app.route('/api/orders/<order_id>', methods=['GET'])
def get_order_by_id(order_id):
    order = Order.query.filter_by(order_id=order_id).first()
    if order:
        return jsonify(order.to_dict())
    return jsonify({'message': 'Order not found'}), 404


@app.route('/api/orders/<order_id>/status', methods=['PATCH'])
def update_order_status(order_id):
    data = request.get_json(silent=True) or {}
    new_status = (data.get('status') or '').strip()
    allowed_statuses = {'Processing', 'Shipped', 'Delivered', 'Cancelled'}

    if new_status not in allowed_statuses:
        return jsonify({
            'success': False,
            'message': f"Invalid status. Allowed: {', '.join(sorted(allowed_statuses))}"
        }), 400

    order = Order.query.filter_by(order_id=order_id).first()
    if not order:
        return jsonify({'success': False, 'message': 'Order not found'}), 404

    order.status = new_status
    db.session.commit()

    return jsonify({
        'success': True,
        'message': 'Order status updated successfully',
        'order': order.to_dict()
    })


@app.route('/api/orders/user/<user_id>', methods=['GET'])
def get_orders_by_user(user_id):
    orders = Order.query.filter_by(user_id=user_id).order_by(Order.created_at.desc()).all()
    return jsonify([o.to_dict() for o in orders])


@app.route('/api/orders', methods=['POST'])
def create_order():
    data = request.get_json()
    
    # Generate order ID
    order_id = 'TOH' + ''.join(random.choices(string.ascii_uppercase + string.digits, k=8))
    
    # Create order
    new_order = Order(
        order_id=order_id,
        user_id=data.get('user_id'),  # Optional
        recipient_name=data['recipient_name'],
        recipient_phone=data['recipient_phone'],
        recipient_address=data['recipient_address'],
        recipient_city=data['recipient_city'],
        recipient_state=data['recipient_state'],
        recipient_pincode=data['recipient_pincode'],
        sender_name=data['sender_name'],
        sender_email=data['sender_email'],
        gift_message=data.get('gift_message', ''),
        occasion=data.get('occasion', ''),
        payment_method=data['payment_method'],
        total_amount=data['total_amount'],
        status='Processing'
    )
    
    db.session.add(new_order)
    
    # Add order items
    for item in data.get('items', []):
        order_item = OrderItem(
            order=new_order,
            product_id=item['product_id'],
            quantity=item['quantity'],
            price_at_time=item['price_at_time']
        )
        db.session.add(order_item)
    
    db.session.commit()
    
    return jsonify({
        'success': True, 
        'message': 'Order placed successfully!', 
        'order': new_order.to_dict()
    })


# ==================== Initialize Database ====================

def init_db():
    """Initialize database and populate with sample products"""
    with app.app_context():
        def build_occasion_specific_products():
            """Build 12 unique gifts per occasion with one-to-one occasion mapping."""
            occasion_meta = {
                'birthday': {'label': 'Birthday', 'prefix': 'gbd', 'category': 'cakes', 'emoji': '🎂', 'base_price': 699, 'gender': 'unisex', 'age_groups': ['kids', 'teens', 'adults']},
                'anniversary': {'label': 'Anniversary', 'prefix': 'gan', 'category': 'personalized', 'emoji': '💝', 'base_price': 999, 'gender': 'unisex', 'age_groups': ['adults']},
                'diwali': {'label': 'Diwali', 'prefix': 'gdw', 'category': 'hampers', 'emoji': '🪔', 'base_price': 899, 'gender': 'unisex', 'age_groups': ['teens', 'adults', 'seniors']},
                'holi': {'label': 'Holi', 'prefix': 'gho', 'category': 'hampers', 'emoji': '🎨', 'base_price': 799, 'gender': 'unisex', 'age_groups': ['kids', 'teens', 'adults']},
                'rakhi': {'label': 'Rakhi', 'prefix': 'grk', 'category': 'hampers', 'emoji': '🧵', 'base_price': 799, 'gender': 'unisex', 'age_groups': ['teens', 'adults']},
                'eid': {'label': 'Eid', 'prefix': 'ged', 'category': 'sweets', 'emoji': '🌙', 'base_price': 899, 'gender': 'unisex', 'age_groups': ['adults', 'seniors']},
                'christmas': {'label': 'Christmas', 'prefix': 'gxm', 'category': 'hampers', 'emoji': '🎄', 'base_price': 999, 'gender': 'unisex', 'age_groups': ['kids', 'teens', 'adults']},
                'wedding': {'label': 'Wedding', 'prefix': 'gwd', 'category': 'hampers', 'emoji': '💒', 'base_price': 1499, 'gender': 'unisex', 'age_groups': ['adults', 'seniors']},
                'baby': {'label': 'New Baby', 'prefix': 'gbb', 'category': 'personalized', 'emoji': '👶', 'base_price': 899, 'gender': 'unisex', 'age_groups': ['kids']},
                'valentines_day': {'label': "Valentine's", 'prefix': 'gvd', 'category': 'flowers', 'emoji': '🌹', 'base_price': 999, 'gender': 'unisex', 'age_groups': ['teens', 'adults']},
                'navratri': {'label': 'Navratri', 'prefix': 'gnv', 'category': 'hampers', 'emoji': '🕯️', 'base_price': 899, 'gender': 'unisex', 'age_groups': ['teens', 'adults', 'seniors']},
                'ganesh_chaturthi': {'label': 'Ganesh Chaturthi', 'prefix': 'ggc', 'category': 'hampers', 'emoji': '🐘', 'base_price': 999, 'gender': 'unisex', 'age_groups': ['teens', 'adults', 'seniors']}
            }
            gift_suffixes = [
                'Celebration Hamper',
                'Premium Gift Box',
                'Sweet Treat Basket',
                'Signature Keepsake Set',
                'Deluxe Surprise Kit',
                'Family Joy Combo',
                'Classic Festive Pack',
                'Royal Special Bundle',
                'Elegant Decor Set',
                'Memory Maker Collection',
                'Grand Gifting Edition',
                'Ultimate Cheer Crate'
            ]

            products = []
            for occasion in TARGET_OCCASIONS:
                meta = occasion_meta[occasion]
                for index, suffix in enumerate(gift_suffixes, start=1):
                    products.append({
                        'id': f"{meta['prefix']}{index}",
                        'name': f"{meta['label']} {suffix}",
                        'description': f"Curated {meta['label'].lower()} gift designed for this occasion.",
                        'price': meta['base_price'] + (index * 100),
                        'category': meta['category'],
                        'emoji': meta['emoji'],
                        'occasions': [occasion],
                        'gender': meta['gender'],
                        'age_groups': meta['age_groups']
                    })
            return products

        def enforce_single_occasion_per_gift():
            """Ensure products are not shared across multiple occasions."""
            updated = False
            all_products = Product.query.order_by(Product.id.asc()).all()
            for product in all_products:
                valid_occasions = [o for o in (product.occasions or []) if o in TARGET_OCCASIONS]
                if not valid_occasions:
                    continue
                if product.occasions != [valid_occasions[0]]:
                    product.occasions = [valid_occasions[0]]
                    updated = True

            if updated:
                db.session.commit()

        def ensure_minimum_individual_gifts():
            """Guarantee at least the required number of unique gifts per occasion."""
            counts = {occasion: 0 for occasion in TARGET_OCCASIONS}
            all_products = Product.query.order_by(Product.id.asc()).all()
            for product in all_products:
                valid_occasions = [o for o in (product.occasions or []) if o in TARGET_OCCASIONS]
                if len(valid_occasions) == 1:
                    counts[valid_occasions[0]] += 1

            inserted = 0
            existing_ids = {product.id for product in all_products}
            for occasion in TARGET_OCCASIONS:
                while counts[occasion] < MIN_PRODUCTS_PER_OCCASION:
                    new_index = counts[occasion] + 1
                    fallback_id = f"gx{occasion[:2]}{new_index}"
                    while fallback_id in existing_ids:
                        new_index += 1
                        fallback_id = f"gx{occasion[:2]}{new_index}"

                    product = Product(
                        id=fallback_id,
                        name=f"{occasion.replace('_', ' ').title()} Special Gift {new_index}",
                        description=f"Exclusive gifting option for {occasion.replace('_', ' ')}.",
                        price=999 + (new_index * 100),
                        category='hampers',
                        emoji='🎁',
                        occasions=[occasion],
                        gender='unisex',
                        age_groups=['teens', 'adults']
                    )
                    db.session.add(product)
                    existing_ids.add(fallback_id)
                    counts[occasion] += 1
                    inserted += 1

            if inserted:
                db.session.commit()

            return inserted

        def enforce_exact_individual_gifts():
            """Trim occasion mappings so each occasion has exactly the configured count."""
            products_by_occasion = {occasion: [] for occasion in TARGET_OCCASIONS}
            all_products = Product.query.order_by(Product.id.asc()).all()
            for product in all_products:
                valid_occasions = [o for o in (product.occasions or []) if o in TARGET_OCCASIONS]
                if len(valid_occasions) == 1:
                    products_by_occasion[valid_occasions[0]].append(product)

            trimmed = 0
            for occasion in TARGET_OCCASIONS:
                products = products_by_occasion[occasion]
                if len(products) <= MIN_PRODUCTS_PER_OCCASION:
                    continue

                # Prefer keeping generated occasion-specific products.
                products.sort(key=lambda p: (0 if p.id.startswith('g') else 1, p.id))
                overflow = products[MIN_PRODUCTS_PER_OCCASION:]
                for product in overflow:
                    product.occasions = []
                    trimmed += 1

            if trimmed:
                db.session.commit()

            return trimmed

        # Create all tables
        db.create_all()

        def ensure_user_details_schema():
            inspector = inspect(db.engine)
            tables = set(inspector.get_table_names())
            if 'user_details' not in tables:
                return

            columns = {column['name'] for column in inspector.get_columns('user_details')}
            if 'profile_image' not in columns:
                db.session.execute(text('ALTER TABLE user_details ADD COLUMN profile_image LONGTEXT'))
                db.session.commit()

        ensure_user_details_schema()

        def ensure_user_details_records():
            # Backfill user_details for existing users if missing.
            inserted = 0
            for user in User.query.order_by(User.id.asc()).all():
                details = UserDetail.query.filter_by(user_id=user.id).first()
                if details:
                    continue
                db.session.add(UserDetail(
                    user_id=user.id,
                    full_name=user.name,
                    email=user.email,
                    phone=user.phone,
                    password=user.password,
                    profile_image=None
                ))
                inserted += 1

            if inserted:
                db.session.commit()

        ensure_user_details_records()

        existing_products = {product.id: product for product in Product.query.order_by(Product.id.asc()).all()}
        inserted_count = 0
        updated_count = 0
        for p_data in build_occasion_specific_products():
            existing = existing_products.get(p_data['id'])
            if existing:
                changed = False
                for field in ['name', 'description', 'price', 'category', 'emoji', 'occasions', 'gender', 'age_groups']:
                    if getattr(existing, field) != p_data[field]:
                        setattr(existing, field, p_data[field])
                        changed = True
                if changed:
                    updated_count += 1
            else:
                db.session.add(Product(**p_data))
                inserted_count += 1

        if inserted_count or updated_count:
            db.session.commit()

        enforce_single_occasion_per_gift()
        auto_inserted = ensure_minimum_individual_gifts()
        trimmed_count = enforce_exact_individual_gifts()
        print(
            f"Catalog sync complete. Inserted={inserted_count}, "
            f"Updated={updated_count}, AutoFilled={auto_inserted}, "
            f"Trimmed={trimmed_count}."
        )


# ==================== Main Entry Point ====================

if __name__ == "__main__":
    # Initialize database
    init_db()
    
    # Run the app
    app.run(debug=True, host='0.0.0.0', port=5000)
