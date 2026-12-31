# frozen_string_literal: true

# Chrome 158+ rejects the "*" origin that Capybara 3.40 uses to clean the browser
# after each example ("invalid argument: * is not a valid URL").
# Clear all the cookies instead. Local storage is not cleared, but it is kept per
# host and each organization in the specs has its own host.
#
# Remove this file once Capybara is upgraded to a release with the fix:
# https://github.com/teamcapybara/capybara/issues/2865
require "capybara/selenium/driver"

module CapybaraChromeReset
  private

  def execute_cdp(cmd, params = {})
    super
  rescue Selenium::WebDriver::Error::InvalidArgumentError
    raise unless cmd == "Storage.clearDataForOrigin" && params[:origin] == "*"

    super("Network.clearBrowserCookies")
  end
end

Capybara::Selenium::Driver::ChromeDriver.prepend(CapybaraChromeReset)
