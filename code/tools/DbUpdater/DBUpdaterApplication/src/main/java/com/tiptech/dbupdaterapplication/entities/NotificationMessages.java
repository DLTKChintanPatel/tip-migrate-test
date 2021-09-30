package com.tiptech.dbupdaterapplication.entities;

public class NotificationMessages {
    public static final String TIME_ZONE_NOTIFICATION_TEXT = "\n The Database update shall update all existing Date/Time values to be UTC 0. " +
            "The Business Unit Timezone will be used as an offset to present the Date/Time localized for the Business Unit user. \n" +
            " Please ensure your functional admin reviews and updates the timezone in the application for each business unit ";
}
