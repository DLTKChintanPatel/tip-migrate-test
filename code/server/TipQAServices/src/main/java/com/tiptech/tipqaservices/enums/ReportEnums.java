// LINT_TAG AF2D12BA70FA12373F8609F4420EFD04EF0E66686627BA4D2485B20A8D57856C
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
