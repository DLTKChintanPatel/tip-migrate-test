// LINT_TAG 326D7C59BE1F360E6F1E027E03FDB70879FBD2CBF4EBC23152B7BF1EA7845806
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.util;

import java.util.concurrent.TimeUnit;

/**
 *
 * @author mob
 */
public class AgentUtil {
    
    public static TimeUnit convertScheduleType( String scheduleType ) {
        if ("MINUTES".equalsIgnoreCase(scheduleType)) {
            return TimeUnit.MINUTES;
        }
        else if ("HOURS".equalsIgnoreCase(scheduleType)) {
            return TimeUnit.HOURS;
        }
        else if ("DAYS".equalsIgnoreCase(scheduleType)) {
            return TimeUnit.DAYS;
        }
        else {
            return TimeUnit.MINUTES;
        }
    }
    
}
