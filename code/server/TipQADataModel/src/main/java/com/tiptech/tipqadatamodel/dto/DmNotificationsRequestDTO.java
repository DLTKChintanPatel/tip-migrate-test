/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;


import com.tiptech.tipqadatamodel.domain.DmNotifications;
import java.util.List;

/**
 *
 * @author Pankaj
 */
public class DmNotificationsRequestDTO {
    
     
     private long dmsn;
     private String businessUnit;
     private List<DmNotifications> dmNotificationsList;
     
    public long getDmsn() {
        return dmsn;
    }

    public void setDmsn(long dmsn) {
        this.dmsn = dmsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public List<DmNotifications> getDmNotificationsList() {
        return dmNotificationsList;
    }

    public void setDmNotificationsList(List<DmNotifications> dmNotificationsList) {
        this.dmNotificationsList = dmNotificationsList;
    }
  
}
