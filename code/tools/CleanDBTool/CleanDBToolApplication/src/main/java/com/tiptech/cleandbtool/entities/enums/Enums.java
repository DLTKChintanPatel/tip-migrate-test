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

    public enum TAB_NAME {
        DATA_CONVERSION_TOOL("dataConversionToolTab"),
        PART_NUMBER_CLEANUP("partNumberCleanupTab");

        private final String value;
        TAB_NAME(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum INFO_TEXT {
        PART_NUMBER_CLEANUP_INFO("Part Number Cleanup is a tool that allows a user to upload a series of one or more part numbers via an input file. The system will read that file and using the connected TIPQA database, purge [permanently delete] any process data related to the part numbers provided. \n" +
                "\n" +
                "Only process data for the following modules are affected by this tool:\n" +
                "- Receiving Inspection\n" +
                "- Inprocess Inspection\n" +
                "- Nonconformance\n" +
                "- Corrective Action\n"),

        DATA_CONVERSION_TOOL_INFO("Data Conversion Tool allows the users to do a mass update to specific values or combination of values throughout the Application.\n" +
                "\n" +
                "This tool will require a Master INI file that will contain the references to the CSV data sheets and where to use these elements. It will also require the user to declare the tables in which the values/combination of values should be updated. \n" +
                "\n" +
                "The CSV files should be structured in a block format such as v1 = original value, v2 = update value. This can be repeated as many times as you need for the combinations required to identify the records to process.\n" +
                "\n" +
                "Example files can be provided by a TIPTechnologies member to assist in planning out the exercise. The tool can utilize a keyword of ;Main to perform validations before conversion and additional details can be found in the 'TIPWeb Database Toolset Guide'\n");

        private final String value;
        INFO_TEXT(String value) {
            this.value = value;
        }
        public String getValue() {
            return value;
        }
    }

    public enum PLACE_HOLDER_TEXT {
        DATA_CONV_DIRECTORY_PLACE_HOLDER_TEXT("Select or drag and drop an INI file here...");

        private final String value;
        PLACE_HOLDER_TEXT(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum BORDER_COLOR {
        GRAY_BORDER_COLOR("-fx-border-color: #D3D3D3;");
        private final String value;
        BORDER_COLOR(String value) {
            this.value = value;
        }
        public String getValue() {
            return value;
        }
    }
}

