// LINT_TAG BC7596E10B4D27C7A35A0C7BF5AA4511EEC6484EE6D132CBB9DC4B3374969F95
package com.tiptech.tipqaservices.enums;

import java.awt.Color;

public final class ReportEnums {
    
    public static enum GT_RR_APPRAISER_CHART_SERIES_TYPE {
        XBAR ("XBAR", Color.BLACK),
        UCL ("UCL", Color.RED),
        LCL ("LCL", Color.BLUE),
        XBARBAR ("XBarBar", Color.YELLOW);

        private final String value;
        private final Color seriesColor;
        private GT_RR_APPRAISER_CHART_SERIES_TYPE(String value, Color seriesColor) {
            this.value = value;
            this.seriesColor = seriesColor;
        }

        public String getValue() {
            return value;
        }

        public Color getSeriesColor() {
            return seriesColor;
        }
        
    };
}
