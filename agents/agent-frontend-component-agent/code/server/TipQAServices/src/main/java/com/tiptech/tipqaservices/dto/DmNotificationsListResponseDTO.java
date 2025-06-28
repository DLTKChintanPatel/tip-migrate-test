/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.DmNotifications;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

/**
 *
 * @author CSD5601
 */
public class DmNotificationsListResponseDTO extends BaseDTO{
    
     private List<DmNotifications> dmNotificationsList;

    public List<DmNotifications> getDmNotificationsList() {
        
        return dmNotificationsList;
    }

    public void setDmNotificationsList(List<DmNotifications> dmNotificationsList) {
        this.dmNotificationsList = dmNotificationsList;
    }
     
     
}
