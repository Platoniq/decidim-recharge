# frozen_string_literal: true

# Decidim 0.30 creates tables with `gen_random_uuid()` as default. PostgreSQL has it
# built in since version 13; on PostgreSQL 12 it comes from the pgcrypto extension.
class EnablePgcryptoExtension < ActiveRecord::Migration[7.0]
  def up
    enable_extension "pgcrypto"
  end

  # The tables created by Decidim use the function, so the extension stays.
  def down; end
end
