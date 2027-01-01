# frozen_string_literal: true

# The application loads Matomo with the site 18 (see _head_extra.html.erb). The header
# snippets loaded it again with the old site 2, so every visit was sent twice.
class RemoveOldMatomoSite < ActiveRecord::Migration[7.2]
  class Organization < ActiveRecord::Base
    self.table_name = :decidim_organizations
  end

  MATOMO = /\s*<!-- Matomo -->(?:(?!<!-- End Matomo Code -->).)*?'setSiteId', '2'.*?<!-- End Matomo Code -->/m

  def up
    Organization.where("header_snippets LIKE '%setSiteId%'").find_each do |organization|
      organization.update!(header_snippets: organization.header_snippets.sub(MATOMO, ""))
    end
  end

  def down
    raise ActiveRecord::IrreversibleMigration
  end
end
