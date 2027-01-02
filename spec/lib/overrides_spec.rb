# frozen_string_literal: true

require "rails_helper"

# We make sure that the checksum of the file overridden is the same
# as the expected. If this test fails, it means that the overridden
# file should be updated to match any change/bug fix introduced in the core
checksums = [
  {
    package: "decidim-core",
    files: {
      # layouts
      "/app/views/layouts/decidim/_head_extra.html.erb" => "25642b423f3b3a1ac9c69bf558a6b791",
      "/app/views/layouts/decidim/_logo.html.erb" => "e6e7c1e8c1fb3954760c768b9f051b3b",
      "/app/views/layouts/decidim/footer/_main_legal.html.erb" => "d4d3e477b5eb6840b915a836b1a7f417",
      "/app/views/layouts/decidim/footer/_main_links.html.erb" => "dd8116c2efb970bb6d5f3d2e24d14f24",
      "/app/views/layouts/decidim/footer/_main_social_media_links.html.erb" => "5b57ccb9eefce8bf5a3d9ea44c3d67cd",
      "/app/views/layouts/decidim/footer/_mini.html.erb" => "c67cc97db27cdcf926f60682e399f688",
      "/app/cells/decidim/content_blocks/footer_sub_hero/show.erb" => "035de9ede46f4aed34fb11352dde98c1",
      "/app/cells/decidim/content_blocks/sub_hero/show.erb" => "1624a0f9382010481af8c2b94bdd61fe",
      "/app/models/decidim/organization.rb" => "977969a742ef2ef7515395fcf6951df7" # add linkedin to social handlers
    }
  },
  {
    package: "decidim-admin",
    files: {
      "/app/commands/decidim/admin/update_organization.rb" => "21efef30224b59f0df134c3e6f14e258", # add linkedin to social handlers
      "/app/forms/decidim/admin/organization_form.rb" => "3f6d0d8a6a58f95688804f82593e4bff" # add linkedin to social handlers
    }
  }
]

describe "Overridden files", type: :view do
  checksums.each do |item|
    spec = Gem::Specification.find_by_name(item[:package])

    item[:files].each do |file, signature|
      next unless spec

      it "#{spec.gem_dir}#{file} matches checksum" do
        expect(md5("#{spec.gem_dir}#{file}")).to eq(signature)
      end
    end
  end

  private

  def md5(file)
    Digest::MD5.hexdigest(File.read(file))
  end
end
