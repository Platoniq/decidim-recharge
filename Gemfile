# frozen_string_literal: true

source "https://rubygems.org"

ruby RUBY_VERSION
DECIDIM_VERSION = "0.30.9"

gem "decidim", DECIDIM_VERSION
gem "decidim-conferences", DECIDIM_VERSION
# gem "decidim-initiatives", DECIDIM_VERSION
# gem "decidim-templates", DECIDIM_VERSION

gem "decidim-alternative_landing", git: "https://github.com/Platoniq/decidim-module-alternative_landing", branch: "release/0.30-stable"
gem "decidim-decidim_awesome", git: "https://github.com/decidim-ice/decidim-module-decidim_awesome", branch: "release/0.30-stable"
gem "decidim-direct_verifications", git: "https://github.com/Platoniq/decidim-verifications-direct_verifications", branch: "release/0.30-stable"
gem "decidim-extra_user_fields", git: "https://github.com/openpoke/decidim-module-extra_user_fields", branch: "release/0.30-stable"
gem "decidim-term_customizer", git: "https://github.com/mainio/decidim-module-term_customizer", branch: "release/0.30-stable"

gem "bootsnap", "~> 1.3"

gem "puma", ">= 5.0.0"
gem "rack-attack", "~> 6.7"

gem "faker"

gem "wicked_pdf", "~> 2.1"

gem "sidekiq", "~> 6.0"
gem "sidekiq-cron"

# The server runs Ubuntu 20.04 (glibc 2.31) and the precompiled nokogiri 1.20 needs glibc 2.34.
# Remove this line once the server runs Ubuntu 22.04 or newer.
gem "nokogiri", "~> 1.19.8"

group :development, :test do
  gem "byebug", "~> 11.0", platform: :mri
  gem "rubocop-faker"

  gem "brakeman"
  gem "decidim-dev", DECIDIM_VERSION
  gem "mdl"
end

group :development do
  gem "letter_opener_web", "~> 1.3"
  gem "listen", "~> 3.1"
  gem "web-console", "~> 4.0"

  gem "capistrano", "~> 3.14"
  gem "capistrano-bundler"
  gem "capistrano-passenger"
  gem "capistrano-rails"
  gem "capistrano-rails-console"
  gem "capistrano-rbenv"
  gem "capistrano-sidekiq"
end

group :production do
  gem "aws-sdk-s3", require: false
  gem "figaro", "~> 1.2"
end
