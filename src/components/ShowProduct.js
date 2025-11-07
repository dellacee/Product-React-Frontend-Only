import React, { useState } from 'react';
import './ShowProduct.css';

const ShowProduct = () => {
  // Dữ liệu mẫu cho sản phẩm trang sức
  const [products] = useState([
    {
      id: 1,
      name: 'Nhẫn Kim Cương',
      category: 'Nhẫn',
      price: 15000000,
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400',
      description: 'Nhẫn kim cương sang trọng, thiết kế tinh tế'
    },
    {
      id: 2,
      name: 'Dây Chuyền Vàng',
      category: 'Dây chuyền',
      price: 8500000,
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
      description: 'Dây chuyền vàng 18k cao cấp'
    },
    {
      id: 3,
      name: 'Bông Tai Ngọc Trai',
      category: 'Bông tai',
      price: 3200000,
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400',
      description: 'Bông tai ngọc trai tự nhiên'
    },
    {
      id: 4,
      name: 'Vòng Tay Bạc',
      category: 'Vòng tay',
      price: 2500000,
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400',
      description: 'Vòng tay bạc 925 tinh xảo'
    },
    {
      id: 5,
      name: 'Nhẫn Cưới',
      category: 'Nhẫn',
      price: 12000000,
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400',
      description: 'Nhẫn cưới vàng trắng đính đá'
    },
    {
      id: 6,
      name: 'Mặt Dây Chuyền',
      category: 'Dây chuyền',
      price: 5800000,
      image: 'https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=400',
      description: 'Mặt dây chuyền hình trái tim'
    }
  ]);

  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  // Lọc sản phẩm theo danh mục
  const filteredProducts = selectedCategory === 'Tất cả' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  // Format giá tiền
  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  return (
    <div className="show-product-container">
      <header className="header">
        <h1>✨ TRANG SỨC CAO CẤP ✨</h1>
        <p className="subtitle">Bộ sưu tập trang sức đẳng cấp</p>
      </header>

      {/* Bộ lọc danh mục */}
      <div className="filter-section">
        <button 
          className={selectedCategory === 'Tất cả' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setSelectedCategory('Tất cả')}
        >
          Tất cả
        </button>
        <button 
          className={selectedCategory === 'Nhẫn' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setSelectedCategory('Nhẫn')}
        >
          Nhẫn
        </button>
        <button 
          className={selectedCategory === 'Dây chuyền' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setSelectedCategory('Dây chuyền')}
        >
          Dây chuyền
        </button>
        <button 
          className={selectedCategory === 'Bông tai' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setSelectedCategory('Bông tai')}
        >
          Bông tai
        </button>
        <button 
          className={selectedCategory === 'Vòng tay' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setSelectedCategory('Vòng tay')}
        >
          Vòng tay
        </button>
      </div>

      {/* Hiển thị số lượng sản phẩm */}
      <div className="product-count">
        <p>Hiển thị {filteredProducts.length} sản phẩm</p>
      </div>

      {/* Grid sản phẩm */}
      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
              <div className="product-overlay">
                <button className="view-btn">Xem chi tiết</button>
              </div>
            </div>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3 className="product-name">{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">{formatPrice(product.price)}</span>
                <button className="add-to-cart-btn">Thêm vào giỏ</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Trang Sức Jewelry - Sản phẩm chất lượng cao</p>
      </footer>
    </div>
  );
};

export default ShowProduct;
