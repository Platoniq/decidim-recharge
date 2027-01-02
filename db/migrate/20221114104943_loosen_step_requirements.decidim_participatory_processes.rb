# frozen_string_literal: true

# This migration comes from decidim_participatory_processes (originally 20170116135237)
# This file has been modified by `decidim upgrade:migrations` task on 2027-01-01 19:12:22 UTC
class LoosenStepRequirements < ActiveRecord::Migration[5.0]
  def change
    change_column_null(:decidim_participatory_process_steps, :short_description, true)
    change_column_null(:decidim_participatory_process_steps, :description, true)
  end
end
