package com.tiptech.sqlviewutility.entities.enums;

public final class Enums {
    public enum DATABASE_TYPE {
        ORACLE("ORACLE"),
        MSSQL("MSSQL");

        private final String value;

        DATABASE_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public boolean equals(String databaseType) {
            if (databaseType == null) {
                return false;
            }
            return databaseType.equals(this.value);
        }
    }

    public enum INTERFACE_TYPE {
        ORACLE("ORACLE"),
        DELTEK("DELTEK");

        private final String value;

        INTERFACE_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public boolean equals(String databaseType) {
            if (databaseType == null) {
                return false;
            }
            return databaseType.equals(this.value);
        }
    }

    public enum MRP_VERSION {
        V7p1p1p42("V7.1.1.42"),
        V8px("V8.X"),
        DeltekCloudV8px("Cloud V8.X"),
        R12("R12"),
        R12p2p5("R12.2.5"),
        V11p5p10("V11.5.10");

        private final String value;

        MRP_VERSION(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public boolean equals(String databaseType) {
            if (databaseType == null) {
                return false;
            }
            return databaseType.equals(this.value);
        }
    }
}
