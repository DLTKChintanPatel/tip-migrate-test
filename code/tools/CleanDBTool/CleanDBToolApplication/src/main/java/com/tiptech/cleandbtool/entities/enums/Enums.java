package com.tiptech.cleandbtool.entities.enums;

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

    public enum MODULE {
        RI("RI"),
        IP("IP"),
        NC("NC"),
        CA("CA");

        private final String value;
        MODULE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public boolean equals(String module) {
            if(module == null) {
                return false;
            }
            return module.equals(this.value);
        }
    }
}
