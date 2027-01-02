# frozen_string_literal: true

# This migration comes from decidim_participatory_processes (originally 20170809084005)
# This file has been modified by `decidim upgrade:migrations` task on 2027-01-01 19:12:22 UTC
class AddScopesEnabledToParticipatoryProcesses < ActiveRecord::Migration[5.1]
  def change
    add_column :decidim_participatory_processes, :scopes_enabled, :boolean, null: false, default: true
  end
end
