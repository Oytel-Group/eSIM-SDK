# Oytel eSIM SDK

[![JavaScript](https://img.shields.io/npm/v/oytel-esim-sdk?label=JavaScript&logo=npm)](https://www.npmjs.com/package/oytel-esim-sdk)
[![Python](https://img.shields.io/pypi/v/oytel-esim-sdk?label=Python&logo=pypi)](https://pypi.org/project/oytel-esim-sdk/)
[![Ruby](https://img.shields.io/gem/v/oytel-esim-sdk?label=Ruby&logo=rubygems)](https://rubygems.org/gems/oytel-esim-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0.3-blue.svg)](https://oytel.co.uk/openapi.yaml)

**Official multi-language SDKs for the Oytel eSIM API** - The UK's leading wholesale eSIM provider.

🚀 **Build Your Own eSIM Business** - Use our wholesale API to create your own eSIM service, mobile app, or integrate eSIM capabilities into existing platforms. **Start your eSIM reseller business today!**

Provision, manage, and monitor eSIMs programmatically with our comprehensive API. Perfect for entrepreneurs, developers, and businesses looking to enter the lucrative eSIM market.

---

## 🚀 Quick Start

### JavaScript/TypeScript
```bash
npm install oytel-esim-sdk
```

```javascript
import { OytelClient } from 'oytel-esim-sdk';

const client = new OytelClient({
  apiKey: 'sk_sandbox_your_key_here'
});

// Get available plans
const plans = await client.getPlans();

// Provision an eSIM
const esim = await client.provisionESIM({
  plan_id: 'eu-roam-50',
  term_months: 1,
  customer_email: 'customer@example.com',
  customer_name: 'John Doe'
});

console.log('QR Code URL:', esim.qr_code_url);
```

### Python
```bash
pip install oytel-esim-sdk
```

```python
from oytel import OytelClient

client = OytelClient(
    api_key='sk_sandbox_your_key_here'
)

# Get available plans
plans = client.get_plans()

# Provision an eSIM
esim = client.provision_esim(
    plan_id='eu-roam-50',
    term_months=1,
    customer_email='customer@example.com',
    customer_name='John Doe'
)

print(f'QR Code URL: {esim["qr_code_url"]}')
```

### Ruby
```bash
gem install oytel-esim-sdk
```

```ruby
require 'oytel'

client = Oytel::Client.new(
  api_key: 'sk_sandbox_your_key_here'
)

# Get available plans
plans = client.get_plans

# Provision an eSIM
esim = client.provision_esim(
  plan_id: 'eu-roam-50',
  term_months: 1,
  customer_email: 'customer@example.com',
  customer_name: 'John Doe'
)

puts "QR Code URL: #{esim['qr_code_url']}"
```

---

## 💡 **From Code to Cash Flow**

**This isn't just an SDK - it's your path to building a profitable eSIM business!**

🎯 **Success Stories:**
- Travel companies earning **£10k+ monthly** by adding eSIM services
- Developers building **6-figure eSIM marketplaces** using our API  
- Apps generating **passive income** through eSIM integration

💪 **Your eSIM Business Journey:**
1. **🔧 Integrate** - Use this SDK to build your platform (1-2 weeks)
2. **🚀 Launch** - Go live with Oytel's wholesale eSIM inventory  
3. **💰 Scale** - Grow your revenue with our business support programs
4. **🏆 Succeed** - Join our network of successful eSIM entrepreneurs

**Ready to start?** Contact our wholesale team: [wholesale@oytel.online](mailto:wholesale@oytel.online)

---

## 📦 SDK Features

All SDKs provide identical functionality across languages:

- ✅ **Complete API Coverage** - Plans, provisioning, status, usage
- ✅ **Environment Support** - Sandbox and production environments
- ✅ **Authentication Handling** - Automatic API key validation
- ✅ **Error Management** - Comprehensive error handling with detailed messages
- ✅ **Type Safety** - Full TypeScript types, Python type hints, Ruby YARD docs
- ✅ **OpenAPI Integration** - Generated from official API specification
- ✅ **Production Ready** - Comprehensive testing and validation

---

## 💰 Start Your eSIM Business with Oytel

**Turn this SDK into your revenue stream!** Oytel offers the most developer-friendly wholesale eSIM platform:

### 🚀 **Wholesale Business Opportunities**
- 💸 **High Profit Margins** - Earn 20-40% commission on every eSIM sale
- 🌍 **Global Market Access** - 190+ countries, billions of potential customers
- 📱 **White-Label Solutions** - Build your brand, we handle the infrastructure
- 🔧 **Full API Control** - Complete integration flexibility
- 📈 **Scalable Revenue** - From startup to enterprise-level earnings

### 💡 **What You Can Build**
- **Travel Apps** - Integrate eSIMs into travel booking platforms
- **eSIM Stores** - Create your own online eSIM marketplace  
- **B2B Solutions** - Sell to companies with traveling employees
- **Mobile Apps** - Add eSIM functionality to existing apps
- **Reseller Portals** - Build platforms for other resellers

### 🏆 **Why Choose Oytel Wholesale**
- ✅ **Lowest wholesale prices** in the UK market
- ✅ **Instant provisioning** - eSIMs ready in seconds
- ✅ **24/7 developer support** - Technical team ready to help
- ✅ **No minimum orders** - Start small, scale up
- ✅ **Transparent pricing** - No hidden fees or surprises
- ✅ **API-first approach** - Built for developers, by developers

**🎯 Ready to start your eSIM business?** 

👉 **Get Wholesale Access**: [https://oytel.co.uk/wholesale](https://oytel.co.uk/wholesale)  
📞 **Speak to our team**: [wholesale@oytel.online](mailto:wholesale@oytel.online)  
🌐 **Learn more**: [https://oytel.co.uk/](https://oytel.co.uk/)

---

## 📚 Documentation

### API Reference
- **Interactive Docs**: [https://oytel.co.uk/docs](https://oytel.co.uk/docs)
- **OpenAPI Spec**: [https://oytel.co.uk/openapi.yaml](https://oytel.co.uk/openapi.yaml)
- **Developer Portal**: [https://oytel.co.uk/developers](https://oytel.co.uk/developers)

### SDK Documentation
- **JavaScript**: [./javascript/README.md](./javascript/README.md)
- **Python**: [./python/README.md](./python/README.md)
- **Ruby**: [./ruby/README.md](./ruby/README.md)

### Examples
Each SDK includes comprehensive examples:
- **JavaScript**: [./javascript/examples/](./javascript/examples/)
- **Python**: [./python/examples/](./python/examples/)
- **Ruby**: [./ruby/examples/](./ruby/examples/)

---

## 🔑 Authentication

All SDKs require an API key from Oytel:

1. **Sandbox Keys**: `sk_sandbox_...` - Free testing with mock data
2. **Production Keys**: `sk_live_...` - Real billing and eSIM provisioning

**Get Your API Keys**: Contact our wholesale team at [wholesale@oytel.online](mailto:wholesale@oytel.online)

---

## 🏃 Running Examples

### Test All SDKs
```bash
./test-all-sdks.sh
```

### Individual SDK Examples
```bash
# JavaScript
cd javascript && node examples/basic-usage.js

# Python  
cd python && python examples/basic_usage.py

# Ruby
cd ruby && ruby examples/basic_usage.rb
```

---

## 🔧 Development

### Prerequisites
- **Node.js** 18+ (for JavaScript SDK)
- **Python** 3.7+ (for Python SDK)
- **Ruby** 2.7+ (for Ruby SDK)

### Building from Source
```bash
# JavaScript
cd javascript && npm install && npm run build

# Python
cd python && python setup.py sdist bdist_wheel

# Ruby
cd ruby && gem build oytel-esim.gemspec
```

---

## 📞 Support

### Developer Resources
- **Documentation**: [https://oytel.co.uk/developers](https://oytel.co.uk/developers)
- **API Status**: [https://status.oytel.co.uk](https://status.oytel.co.uk)
- **GitHub Issues**: [Issues](https://github.com/Oytel-Group/eSIM-SDK/issues)

### Business Inquiries
- **Wholesale Team**: [wholesale@oytel.online](mailto:wholesale@oytel.online)
- **Technical Support**: [developers@oytel.co.uk](mailto:developers@oytel.co.uk)
- **General Support**: [support@oytel.online](mailto:support@oytel.online)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 🚀 Scale Your Business with Oytel

### 💼 **Enterprise & Wholesale Programs**

**Already successful with our API?** Level up with dedicated business support:

#### **🔥 High-Volume Wholesale**
- 💰 **Volume discounts** - Lower costs as you scale
- ⚡ **Priority provisioning** - Dedicated infrastructure 
- 📊 **Advanced analytics** - Detailed sales and usage reporting
- 💳 **Custom billing** - Net terms and bulk invoicing
- 🎯 **Marketing support** - Co-marketing opportunities

#### **🏢 Enterprise Solutions**
- 🔧 **Custom integrations** - Tailored API implementations
- 👥 **Dedicated account management** - Personal business advisor
- 🛡️ **SLA guarantees** - 99.9% uptime commitment
- 🎨 **White-label platforms** - Complete branded solutions
- 📈 **Business intelligence** - Market insights and trends

#### **🤝 Partnership Programs**
- 🌟 **Certified Partner Status** - Listed on Oytel marketplace
- 📚 **Training and certification** - Technical and sales training
- 🎁 **Marketing materials** - Professional sales collateral
- 💼 **Lead sharing** - Access to enterprise prospects

**💡 Turn your SDK implementation into a thriving eSIM business!**

**Contact our Business Development Team**: [wholesale@oytel.online](mailto:wholesale@oytel.online)  
**Enterprise Solutions**: [enterprise@oytel.online](mailto:enterprise@oytel.online)  
**Partnership Inquiries**: [partners@oytel.online](mailto:partners@oytel.online)

---

<div align="center">

**Made with ❤️ by the Oytel Team**

[Website](https://oytel.co.uk) • [Wholesale](https://oytel.co.uk/wholesale) • [Corporate](https://oytel.co.uk/corporate) • [Support](mailto:support@oytel.online)

</div>