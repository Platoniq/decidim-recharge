# frozen_string_literal: true

# Since 0.31.5 Decidim removes <style>, <script> and <button> tags from HTML blocks but
# leaves the text inside them, so the code would be visible on the page. The styles and
# the carousel of these blocks are part of the application now (knowledge_base.scss and
# carousel.js).
class RemoveCodeFromHtmlBlocks < ActiveRecord::Migration[7.2]
  class ContentBlock < ActiveRecord::Base
    self.table_name = :decidim_content_blocks
  end

  CODE = %r{<(style|script)\b[^>]*>.*?</\1>|<button\b[^>]*class="(?:carousel-nav|indicator)\b[^>]*>.*?</button>}mi

  def up
    blocks = ContentBlock.where("manifest_name LIKE 'html%'").where.not(published_at: nil)
    blocks.where("settings::text ~ 'kb-stack-image|carousel-container'").find_each do |block|
      settings = block.settings.to_h.transform_values { |value| value.is_a?(String) ? value.gsub(CODE, "") : value }
      next if settings == block.settings

      say "Removing code from block #{block.id}"
      block.update!(settings:)
    end
  end

  def down
    raise ActiveRecord::IrreversibleMigration
  end
end
