# frozen_string_literal: true

require_relative "boot"

# Decidim reads its configuration from the environment as soon as it is required,
# which is before figaro's own hook runs. Load config/application.yml first.
figaro_file = File.expand_path("application.yml", __dir__)
if ENV["RAILS_ENV"] == "production" && File.exist?(figaro_file)
  require "figaro"
  Figaro::Application.new(path: figaro_file, environment: "production").load
end

require "decidim/rails"

# Add the frameworks used by your app that are not loaded by Decidim.
# require "action_mailbox/engine"
# require "action_text/engine"
require "action_cable/engine"
require "rails/test_unit/railtie"

# Require the gems listed in Gemfile, including any gems
# you've limited to :test, :development, or :production.
Bundler.require(*Rails.groups)

module DecidimRecharge
  class Application < Rails::Application
    # Initialize configuration defaults for originally generated Rails version.
    config.load_defaults 6.0

    # Settings in config/environments/* take precedence over those specified here.
    # Application configuration can go into files in config/initializers
    # -- all .rb files in that directory are automatically loaded after loading
    # the framework and any gems in your application.
  end
end
