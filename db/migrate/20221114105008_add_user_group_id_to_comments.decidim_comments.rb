# frozen_string_literal: true

# This migration comes from decidim_comments (originally 20170123102043)
# This file has been modified by `decidim upgrade:migrations` task on 2027-01-01 19:12:20 UTC
class AddUserGroupIdToComments < ActiveRecord::Migration[5.0]
  def change
    add_column :decidim_comments_comments, :decidim_user_group_id, :integer, index: true
  end
end
