# frozen_string_literal: true

require "rails_helper"

describe "Footer" do
  let(:organization) { create(:organization) }

  before do
    create(:static_page, slug: "cookies-policy", title: { en: "Cookies policy" }, organization:)
    switch_to_host(organization.host)
    visit decidim.root_path
  end

  it "links to the legal pages" do
    within ".main-footer__down" do
      expect(page).to have_link("Cookies policy", href: "/pages/cookies-policy")
      expect(page).to have_link("Terms and Conditions", href: "/pages/terms-of-service")
      expect(page).to have_link("Cookie settings")
    end
  end
end
