# Eurodib Strapi CMS

Strapi headless CMS for Eurodib website with multi-language support (en-CA, en-US, fr-CA).

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL (for production) or SQLite (for development)

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your configuration
```

### Development

```bash
# Start Strapi development server
npm run develop

# Access admin panel at http://localhost:1337/admin
```

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## ☁️ Strapi Cloud Deployment

### Connecting to Strapi Cloud

1. **Create Strapi Cloud Project**:
   - Go to https://cloud.strapi.io
   - Create a new project
   - Follow the setup wizard

2. **Connect Repository**:
   - Link this GitHub repository to Strapi Cloud
   - Repository: `https://github.com/marketingeurodib/eurodib-strapi-cloud`

3. **Environment Variables**:
   - Strapi Cloud will automatically set required variables
   - No manual configuration needed

4. **Database**:
   - Strapi Cloud provides managed PostgreSQL
   - No database setup required

### After Deployment

1. Access your Strapi Cloud admin panel
2. Create admin user (first-time setup)
3. Configure content types and permissions
4. Add content for each locale (en-CA, en-US, fr-CA)

## 📁 Content Types

### Single Types

- `homepage` - Homepage content with hero slides, categories, brands, etc.
- `brands-page` - Brands listing page
- `about-us` - About Us page
- `contact-page` - Contact page
- `career-page` - Career page
- `parts-service-page` - Parts & Service page
- `our-reps-page` - Our Reps page
- `where-to-buy-page` - Where to Buy page
- `marketing-sponsorship-page` - Marketing & Sponsorship page
- `legal-page` - Legal pages (Terms, Privacy, etc.)
- `blog-archive-page` - Blog archive page

### Collection Types

- `blog-post` - Blog posts/articles
- `product` - Products catalog
- `category` - Product categories
- `subcategory` - Product subcategories
- `brand` - Brand information
- `catalogue` - Product catalogues
- `price-list` - Price lists
- `promo` - Promotions
- `video` - Video content
- `dealer` - Dealer information
- `rep-region` - Sales representative regions

## 🌍 Multi-Language Configuration

### Supported Locales

- `en-CA` (English - Canada) - Default locale
- `en-US` (English - United States)
- `fr-CA` (French - Canada)

### Setting Up Locales

1. Go to **Settings → Internationalization**
2. Ensure all three locales are enabled
3. For each content type, enable localization if needed
4. Create separate content entries for each locale

### Important Notes

- **Single Types**: Each locale needs a separate entry
- **Collection Types**: Each item can have translations
- Always publish content for each locale separately
- Use "Add locale" button when creating new content

## 🔐 Admin Access

### First-Time Setup

1. Access admin panel: `https://your-project.strapi.app/admin`
2. Create admin account
3. Set up roles and permissions

### API Access

- Public API: `https://your-project.strapi.app/api`
- Admin API: `https://your-project.strapi.app/admin`
- API Documentation: `https://your-project.strapi.app/documentation`

## 📝 Environment Variables

### Required for Strapi Cloud

Strapi Cloud automatically manages these, but for local development:

```env
HOST=0.0.0.0
PORT=1337
APP_KEYS=your-app-keys
API_TOKEN_SALT=your-api-token-salt
ADMIN_JWT_SECRET=your-admin-jwt-secret
TRANSFER_TOKEN_SALT=your-transfer-token-salt
JWT_SECRET=your-jwt-secret
```

### Database (Local Development)

```env
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

### Database (Production/Cloud)

Strapi Cloud provides managed PostgreSQL - no configuration needed.

## 🔗 Frontend Integration

The frontend application connects to this Strapi instance via:

```env
STRAPI_URL=https://your-project.strapi.app
NEXT_PUBLIC_STRAPI_URL=https://your-project.strapi.app
```

Update these in the frontend `.env.local` file.

## 📦 Content Management

### Best Practices

1. **Always create separate entries for each locale**
2. **Publish content for each locale separately**
3. **Use consistent naming across locales**
4. **Test content in all three languages**

### Media Files

- Upload media through Strapi admin panel
- Media is stored in `public/uploads/`
- Access via: `https://your-project.strapi.app/uploads/...`

## 🛠️ Development

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run develop

# Access admin: http://localhost:1337/admin
```

### Database Migrations

Strapi handles migrations automatically. For manual migrations:

```bash
npm run strapi migrations:run
```

## 📄 License

Proprietary - Eurodib

## 🔗 Links

- **Strapi Cloud Dashboard**: https://cloud.strapi.io
- **Strapi Documentation**: https://docs.strapi.io
- **Frontend Repository**: https://github.com/marketingeurodib/eurodib-frontend-cloud

## 🆘 Troubleshooting

### Common Issues

1. **Localization not working**: Ensure content types have i18n enabled
2. **API 403 errors**: Check API token and permissions
3. **Media not loading**: Verify media upload permissions

### Support

For issues, contact the development team or check Strapi documentation.
