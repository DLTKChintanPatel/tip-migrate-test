package com.tiptech.sqlviewutility.entities.enums;

public final class AboutEnum {
    public enum ABOUT_INFO {
        LICENSE_INFO("Copyright© 2021 TIP Technologies, Inc. All rights reserved. Unpublished -- rights reserved under " +
                "the copyrights laws of the United States. TIPQA, a trademark of TIP Technologies, Inc."),
        NOTICE_HEADER("Notice to Government Users: "),
        NOTICE_INFO("This is a restricted computer software as defined in 48 C.F.R. 52.227-19. As provided " +
                "in 48 C.F.R. 227.7202-3, the rights of the Department of Defence regarding its use, reproduction and " +
                "disclosure are as set forth in the Software License agreement between its contractor and TIP. This " +
                "software is subjected to the terms and conditions of the Software License agreement between TIP " +
                "Technologies, Inc., or its agents, and the License to which this Software is Licensed. It is " +
                "Confidential and proprietary information of TIP Technologies, Inc. which is legally privileged. This " +
                "information is not to be distributed, in any manner, to any other party without the prior express " +
                "written consent of TIP technologies, Inc.");

        private final String value;

        ABOUT_INFO(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }
}
