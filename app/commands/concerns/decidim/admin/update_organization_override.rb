# frozen_string_literal: true

module Decidim
  module Admin
    # Saves the LinkedIn handler together with the other social handlers.
    # Prepended so the attributes Decidim adds in newer versions are kept.
    module UpdateOrganizationOverride
      private

      def attributes
        super.merge(linkedin_handler: form.linkedin_handler)
      end
    end
  end
end
