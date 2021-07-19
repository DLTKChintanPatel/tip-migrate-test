package com.tiptech.tipqaservices.enums;

public final class MigrationEnums {
    public enum BU_MIGRATION_OBJECTS {
        NOTIFICATION_TEMPLATE("notification_templates"),
        ATTACHMENT_DIR("attachment_dir"),
        ATTACHMENT_FILE("attachments");
        private final String fileName;
        BU_MIGRATION_OBJECTS (String fileName) {
            this.fileName = fileName;
        }

        public String getFileName() {
            return this.fileName;
        }
    }
}
