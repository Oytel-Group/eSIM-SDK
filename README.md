# Oytel eSIM SDK

[![JavaScript](https://img.shields.io/npm/v/oytel-esim-sdk?label=JavaScript&logo=npm)](https://www.npmjs.com/package/oytel-esim-sdk)
[![Python](https://img.shields.io/pypi/v/oytel-esim-sdk?label=Python&logo=pypi)](https://pypi.org/project/oytel-esim-sdk/)
[![Ruby](https://img.shields.io/gem/v/oytel-esim-sdk?label=Ruby&logo=rubygems)](https://rubygems.org/gems/oytel-esim-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0.3-blue.svg)](https://oytel.co.uk/openapi.yaml)

**Official multi-language SDKs for the Oytel eSIM API** - The UK's leading wholesale eSIM provider.

Provision, manage, and monitor eSIMs programmatically with our comprehensive API. Built for enterprise customers, wholesale partners, and developers.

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

## 🌍 About Oytel

**Oytel Mobile** is the UK's leading eSIM provider, offering:

- 🌍 **Global eSIM Coverage** - 190+ countries worldwide
- 💰 **Wholesale eSIM Solutions** - Enterprise and reseller programs
- 📱 **Consumer eSIMs** - Individual plans for travelers
- 🔧 **Developer APIs** - Easy integration for businesses

**Learn More**: [https://oytel.co.uk/](https://oytel.co.uk/)
- **Wholesale eSIM**: [https://oytel.co.uk/wholesale](https://oytel.co.uk/wholesale)
- **Business Solutions**: [https://oytel.co.uk/corporate](https://oytel.co.uk/corporate)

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

## 🚀 Enterprise Solutions

Looking for custom eSIM solutions, higher rate limits, or enterprise support?

**Contact our Enterprise Team**: [enterprise@oytel.online](mailto:enterprise@oytel.online)

- Custom API rate limits
- Dedicated account management
- Priority technical support
- White-label solutions
- Bulk eSIM provisioning
- Custom integrations

---

<div align="center">

**Made with ❤️ by the Oytel Team**

[Website](https://oytel.co.uk) • [Wholesale](https://oytel.co.uk/wholesale) • [Corporate](https://oytel.co.uk/corporate) • [Support](mailto:support@oytel.online)

</div>