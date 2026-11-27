import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchProducts, fetchCategories } from '../services/api';
import ProductCard from '../components/ProductCard';
import PriceRangeFilter from '../components/PriceRangeFilter';
import PageHero from '../components/PageHero';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCategory = searchParams.get('category') || 'All';
  const urlSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedType, setSelectedType] = useState('All');
  const [search, setSearch] = useState(urlSearch);
  const [sort, setSort] = useState('');

  const [categoryBounds, setCategoryBounds] = useState({ min: 0, max: 5000 });
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [applyPriceFilter, setApplyPriceFilter] = useState(false);

  // Sync state whenever URL query params change (e.g., clicking a category from Home or Footer)
  useEffect(() => {
    const incomingCat = searchParams.get('category') || 'All';
    const incomingSearch = searchParams.get('search') || '';

    setSelectedCategory(incomingCat);
    setSelectedType('All');
    setApplyPriceFilter(false);
    setSearch(incomingSearch);
  }, [searchParams]);

  // Fetch categories once
  useEffect(() => {
    fetchCategories()
      .then((res) => {
        const list = res?.data?.categories || res?.data || [];
        setCategories(Array.isArray(list) ? list : []);
      })
      .catch((err) => {
        console.error('Error fetching categories:', err);
        setCategories([]);
      });
  }, []);

  // Fetch products whenever filters change
  useEffect(() => {
    let isMounted = true;

    const loadFilteredProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (search.trim()) params.search = search.trim();
        if (selectedCategory !== 'All') params.category = selectedCategory;
        if (selectedType !== 'All') params.productType = selectedType;
        if (sort) params.sort = sort;
        if (applyPriceFilter) {
          params.minPrice = priceRange[0];
          params.maxPrice = priceRange[1];
        }

        const res = await fetchProducts(params);
        if (!isMounted) return;

        const productList = res?.data?.products || res?.data || [];
        setProducts(Array.isArray(productList) ? productList : []);

        const bounds = res?.data?.priceRange || { min: 0, max: 5000 };
        setCategoryBounds({
          min: bounds.min ?? 0,
          max: bounds.max ?? 5000,
        });

        if (!applyPriceFilter) {
          setPriceRange([bounds.min ?? 0, bounds.max ?? 5000]);
        }
      } catch (err) {
        console.error('Error fetching filtered products:', err);
        if (isMounted) setProducts([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadFilteredProducts();

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    selectedCategory,
    selectedType,
    search,
    sort,
    applyPriceFilter,
    priceRange[0],
    priceRange[1],
  ]);

  const handleCategoryChange = (catName) => {
    setSelectedCategory(catName);
    setSelectedType('All');
    setApplyPriceFilter(false);

    const nextParams = new URLSearchParams(searchParams);
    if (catName === 'All') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', catName);
    }
    setSearchParams(nextParams);
  };

  const handlePriceSliderChange = (newRange) => {
    setPriceRange(newRange);
    setApplyPriceFilter(true);
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedType('All');
    setSearch('');
    setSort('');
    setApplyPriceFilter(false);
    setSearchParams({});
  };

  const safeCategories = Array.isArray(categories) ? categories : [];
  const activeCategoryObj = safeCategories.find((c) => c.name === selectedCategory) || null;
  const availableProductTypes = Array.isArray(activeCategoryObj?.productTypes)
    ? activeCategoryObj.productTypes
    : [];

  return (
    <div className="elzora-shop-page">
      {/* Internal CSS Hover Styles */}
      <style>{`
        .elzora-shop-page .shop-filter-card {
          transition: box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .elzora-shop-page .shop-filter-card:hover {
          border-color: rgba(107, 39, 55, 0.35) !important;
          box-shadow: 0 10px 26px rgba(61, 21, 34, 0.07) !important;
        }

        .elzora-shop-page .shop-search-input {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .elzora-shop-page .shop-search-input:hover,
        .elzora-shop-page .shop-search-input:focus {
          border-color: var(--elzora-burgundy, #6b2737);
          box-shadow: 0 0 0 3px rgba(107, 39, 55, 0.1);
        }

        .elzora-shop-page .shop-cat-btn {
          transition: all 0.22s ease;
          border: 1px solid transparent;
        }
        .elzora-shop-page .shop-cat-btn:hover {
          background-color: var(--elzora-soft-blush, #f6e6e5) !important;
          color: var(--elzora-burgundy, #6b2737) !important;
          transform: translateX(4px);
        }
        .elzora-shop-page .shop-cat-btn.btn-elzora:hover {
          background-color: var(--elzora-dark-wine, #3d1522) !important;
          color: #ffffff !important;
        }

        .elzora-shop-page .shop-type-pill {
          transition: all 0.22s ease;
        }
        .elzora-shop-page .shop-type-pill:hover {
          background-color: var(--elzora-burgundy, #6b2737) !important;
          color: #ffffff !important;
          border-color: var(--elzora-burgundy, #6b2737) !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(107, 39, 55, 0.18);
        }

        .elzora-shop-page .shop-reset-btn {
          transition: all 0.22s ease;
        }
        .elzora-shop-page .shop-reset-btn:hover {
          background-color: var(--elzora-burgundy, #6b2737) !important;
          color: #ffffff !important;
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(61, 21, 34, 0.16);
        }

        .elzora-shop-page .shop-sort-select {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
          cursor: pointer;
        }
        .elzora-shop-page .shop-sort-select:hover,
        .elzora-shop-page .shop-sort-select:focus {
          border-color: var(--elzora-burgundy, #6b2737);
          box-shadow: 0 0 0 3px rgba(107, 39, 55, 0.1);
        }

        .elzora-shop-page .shop-product-col > * {
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.3s ease,
                      border-color 0.3s ease;
        }
        .elzora-shop-page .shop-product-col:hover > * {
          transform: translateY(-6px);
          border-color: rgba(107, 39, 55, 0.35) !important;
          box-shadow: 0 16px 32px rgba(61, 21, 34, 0.1) !important;
        }
        .elzora-shop-page .shop-product-col img {
          transition: transform 0.5s ease;
        }
        .elzora-shop-page .shop-product-col:hover img {
          transform: scale(1.05);
        }
      `}</style>

      {/* Hero Banner matching About & Contact */}
      <PageHero
        badge={selectedCategory === 'All' ? 'COMPLETE COLLECTION' : 'DEPARTMENT'}
        title={selectedCategory === 'All' ? 'Shop All Essentials' : selectedCategory}
        subtitle={
          activeCategoryObj?.description ||
          'Explore our complete collection of curated everyday pieces.'
        }
        bgImage="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80"
      />

      <div className="container my-5">
        <div className="row g-4 align-items-start">
          {/* Left Sticky Filter Sidebar */}
          <aside
            className="col-12 col-lg-3 sticky-lg-top"
            style={{ top: '96px', zIndex: 10 }}
          >
            <div
              className="d-flex flex-column gap-3 pe-lg-1"
              style={{
                maxHeight: 'calc(100vh - 116px)',
                overflowY: 'auto',
              }}
            >
              {/* Search Box */}
              <div
                className="p-3 rounded-4 bg-white border shadow-sm shop-filter-card"
                style={{ borderColor: 'rgba(213,169,167,0.4)' }}
              >
                <h6 className="font-serif fw-semibold mb-2">Search Products</h6>
                <input
                  type="text"
                  className="form-control form-control-sm shop-search-input"
                  placeholder="Type product name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Category Filter */}
              <div
                className="p-3 rounded-4 bg-white border shadow-sm shop-filter-card"
                style={{ borderColor: 'rgba(213,169,167,0.4)' }}
              >
                <h6 className="font-serif fw-semibold mb-3">Categories</h6>
                <div className="d-flex flex-column gap-2">
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('All')}
                    className={`btn btn-sm text-start rounded-3 shop-cat-btn ${
                      selectedCategory === 'All' ? 'btn-elzora' : 'btn-light'
                    }`}
                  >
                    All Categories
                  </button>
                  {safeCategories.map((cat) => (
                    <button
                      key={cat._id || cat.name}
                      type="button"
                      onClick={() => handleCategoryChange(cat.name)}
                      className={`btn btn-sm text-start rounded-3 shop-cat-btn ${
                        selectedCategory === cat.name ? 'btn-elzora' : 'btn-light'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Category-Specific Product Types */}
              {availableProductTypes.length > 0 && (
                <div
                  className="p-3 rounded-4 bg-white border shadow-sm shop-filter-card"
                  style={{ borderColor: 'rgba(213,169,167,0.4)' }}
                >
                  <h6 className="font-serif fw-semibold mb-3">{selectedCategory} Types</h6>
                  <div className="d-flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedType('All')}
                      className={`btn btn-sm rounded-3 shop-type-pill ${
                        selectedType === 'All' ? 'btn-elzora' : 'btn-elzora-outline'
                      }`}
                    >
                      All
                    </button>
                    {availableProductTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`btn btn-sm rounded-3 shop-type-pill ${
                          selectedType === type ? 'btn-elzora' : 'btn-elzora-outline'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Dynamic Price Range Slider */}
              <div className="shop-filter-card rounded-4">
                <PriceRangeFilter
                  min={categoryBounds.min}
                  max={categoryBounds.max}
                  value={priceRange}
                  onChange={handlePriceSliderChange}
                />
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-sm btn-elzora-outline w-100 rounded-3 shop-reset-btn"
              >
                Reset All Filters
              </button>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="col-12 col-lg-9">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
              <span className="text-muted small">
                Showing <strong>{products.length}</strong> product{products.length !== 1 && 's'}
                {selectedCategory !== 'All' && (
                  <>
                    {' '}
                    in <strong>{selectedCategory}</strong>
                  </>
                )}
              </span>

              <div className="d-flex align-items-center gap-2">
                <label className="small text-muted text-nowrap">Sort by:</label>
                <select
                  className="form-select form-select-sm shop-sort-select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  style={{ width: '190px' }}
                >
                  <option value="">All</option>
                  <option value="latest">Latest / New Arrivals</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border" style={{ color: 'var(--elzora-burgundy)' }} />
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-5 bg-white rounded-4 border p-4">
                <h5 className="font-serif">No products match your filters</h5>
                <p className="text-muted small">
                  Try adjusting your price range, search term, or category.
                </p>
                <button className="btn btn-elzora btn-sm" onClick={resetFilters}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="row g-4">
                {products.map((product) => (
                  <div key={product._id} className="col-sm-6 col-md-4 shop-product-col">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}