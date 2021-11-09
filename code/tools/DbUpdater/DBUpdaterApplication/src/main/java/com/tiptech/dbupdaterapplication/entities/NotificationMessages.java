package com.tiptech.dbupdaterapplication.entities;

public class NotificationMessages {
    public static String getMessageByFileName(String fileName) {
        String message = "";
        if (fileName.contains("210902b.sql")) {
            message = "\n The Database update shall update all existing Date/Time values to be UTC 0. " 
                    + "The Business Unit Timezone will be used as an offset to present the Date/Time localized for the Business Unit user. \n" 
                    + " Please ensure your functional admin reviews and updates the timezone in the application for each business unit ";
        } else if (fileName.contains("211109a.sql")) {
            message = "\n TIPQA Interface Customers Only \n" 
                    + " The database update will create a new table STG_SERIAL_ASSIGN with identical column set of the INT_SN_TRANS_TMP table. \n" 
                    + " From now on, this table will be used in the web application instead of the existing INT_SN_TRANS_TMP table with maintaining existing functionality as before.";
        }
        
        return message;
    }
}
