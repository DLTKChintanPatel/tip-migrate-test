// LINT_TAG 8454F2CE4E5C0BD7679C937742FDC0FFAAF3F24984BCDA6EE004538AAE693C8C
package com.tiptech.dbupdaterapplication.utils;

public final class Enums {

    public enum DATABASE_TYPE {
        ORACLE("Oracle"),
        MSSQL("MSSQL");

        private final String value;
        DATABASE_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public boolean equals(String databaseType) {
            if(databaseType == null) {
                return false;
            }
            return databaseType.equals(this.value);
        }
    }

    public enum DATABASE_SCHEMA_LABEL {
        LABEL_FOR_ORACLE("Schema Name"),
        LABEL_FOR_MSSQL("Database Name");

        private final String value;
        DATABASE_SCHEMA_LABEL(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum TEXT_STYLE {
        REGULAR("REGULAR"),
        ITALIC("ITALIC"),
        BOLD("BOLD"),
        UNDERLINE("UNDERLINE"),
        BOLD_ITALIC("BOLD_ITALIC"),
        BOLD_UNDERLINE("BOLD_UNDERLINE"),
        ITALIC_UNDERLINE("ITALIC_UNDERLINE"),
        BOLD_ITALIC_UNDERLINE("BOLD_ITALIC_UNDERLINE");

        private final String value;
        TEXT_STYLE(String value) { this.value = value; }

        public String getValue() {
            return value;
        }

    }

}
