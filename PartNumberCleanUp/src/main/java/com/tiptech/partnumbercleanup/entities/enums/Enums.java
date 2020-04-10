package com.tiptech.partnumbercleanup.entities.enums;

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
}
