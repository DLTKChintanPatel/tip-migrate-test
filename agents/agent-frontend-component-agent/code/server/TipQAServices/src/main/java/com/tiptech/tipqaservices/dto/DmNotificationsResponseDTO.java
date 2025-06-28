/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author CSD5601
 */
public class DmNotificationsResponseDTO extends BaseDTO{
    
    private DmNotifications dmNotifications;
    
        public DmNotifications getDmNotificationst() {
        return dmNotifications;
    }

    public void setDmNotifications(DmNotifications dmNotifications) {
        this.dmNotifications = dmNotifications;
    }
}
