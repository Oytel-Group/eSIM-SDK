{{ ... }}
with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setup(
    name="oytel-esim-sdk",
    version="2.1.0",
    author="Oytel Retail",
    author_email="support@oytel.online",
    description="Official Oytel eSIM SDK for Python - B2B Retail Platform Integration",
    long_description=long_description,
    long_description_content_type="text/markdown",
{{ ... }}
        "Homepage": "https://oytel.online/developers",
        "Bug Tracker": "https://github.com/ThePhotoCodeGrapher/Oytel-Mobile/issues",
        "Documentation": "https://oytel.online/docs",
    },
    classifiers=[
        "Development Status :: 5 - Production/Stable",
        "Intended Audience :: Developers",
        "License :: OSI Approved :: MIT License",
        "Operating System :: OS Independent",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
        "Topic :: Communications :: Telephony",
        "Topic :: Software Development :: Libraries :: Python Modules",
    ],
    packages=find_packages(),
    python_requires=">=3.8",
    install_requires=[
        "requests>=2.28.0",
        "pydantic>=2.0.0",
        "typing-extensions>=4.0.0",
    ],
    extras_require={
        "dev": [
            "pytest>=7.0.0",
            "pytest-cov>=4.0.0",
            "black>=23.0.0",
            "flake8>=6.0.0",
            "mypy>=1.0.0",
        ],
    },
    keywords="esim oytel wholesale b2b telecommunications mobile connectivity",
)