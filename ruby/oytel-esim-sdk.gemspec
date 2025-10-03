Gem::Specification.new do |spec|
  spec.name          = "oytel-esim-sdk"
  spec.version       = "2.1.0"
  spec.authors       = ["Oytel Wholesale"]
  spec.email         = ["support@oytel.online"]

  spec.summary       = "Official Oytel eSIM SDK for Ruby - B2B Wholesale Platform Integration"
  spec.description   = "Ruby SDK for Oytel's B2B wholesale eSIM platform. Provision eSIMs from multiple providers with enterprise-grade security and white-label capabilities."
  spec.homepage      = "https://oytel.online/developers"
  spec.license       = "MIT"
  spec.required_ruby_version = ">= 2.7.0"

  spec.metadata["homepage_uri"] = spec.homepage
  spec.metadata["source_code_uri"] = "https://github.com/ThePhotoCodeGrapher/Oytel-Mobile"
  spec.metadata["changelog_uri"] = "https://github.com/ThePhotoCodeGrapher/Oytel-Mobile/blob/main/CHANGELOG.md"
  spec.metadata["bug_tracker_uri"] = "https://github.com/ThePhotoCodeGrapher/Oytel-Mobile/issues"
  spec.metadata["documentation_uri"] = "https://oytel.online/docs"

  # Specify which files should be added to the gem when it is released.
  spec.files = Dir.chdir(File.expand_path(__dir__)) do
    `git ls-files -z`.split("\x0").reject { |f| f.match(%r{\A(?:test|spec|features)/}) }
  end
  spec.bindir        = "exe"
  spec.executables   = spec.files.grep(%r{\Aexe/}) { |f| File.basename(f) }
  spec.require_paths = ["lib"]

  # Runtime dependencies
  spec.add_dependency "faraday", "~> 2.0"
  spec.add_dependency "faraday-net_http", "~> 3.0"
  spec.add_dependency "json", "~> 2.6"

  # Development dependencies
  spec.add_development_dependency "bundler", "~> 2.0"
  spec.add_development_dependency "rake", "~> 13.0"
  spec.add_development_dependency "rspec", "~> 3.0"
  spec.add_development_dependency "webmock", "~> 3.0"
  spec.add_development_dependency "rubocop", "~> 1.0"
  spec.add_development_dependency "yard", "~> 0.9"
end
