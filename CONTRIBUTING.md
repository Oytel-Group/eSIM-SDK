# Contributing to Oytel eSIM SDK

Thank you for your interest in contributing to the Oytel eSIM SDK! We welcome contributions from the community.

## 🤝 How to Contribute

### Reporting Issues
- Use GitHub Issues to report bugs or request features
- Provide detailed information about the issue
- Include SDK version, language, and error messages

### Code Contributions

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Make** your changes
4. **Test** your changes thoroughly
5. **Commit** your changes (`git commit -m 'Add amazing feature'`)
6. **Push** to your branch (`git push origin feature/amazing-feature`)
7. **Open** a Pull Request

## 🧪 Testing

Before submitting a PR, ensure:
- All existing tests pass
- New functionality includes tests
- Code follows existing style conventions

```bash
# Test all SDKs
./test-all-sdks.sh

# Test individual SDKs
cd javascript && npm test
cd python && python -m pytest
cd ruby && rspec
```

## 📝 Code Style

- **JavaScript**: Follow existing ESLint configuration
- **Python**: Follow PEP 8 style guidelines
- **Ruby**: Follow RuboCop conventions
- **Documentation**: Update README and inline docs

## 📧 Questions?

Contact our development team: [developers@oytel.co.uk](mailto:developers@oytel.co.uk)

---

**Thank you for contributing to Oytel!** 🎉
