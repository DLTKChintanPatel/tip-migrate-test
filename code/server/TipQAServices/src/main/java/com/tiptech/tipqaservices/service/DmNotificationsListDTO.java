package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.domain.DmNotifications;
import java.util.List;

public class DmNotificationsListDTO extends BaseDTO {

    private List<DmNotifications> dmNotifications;

    public List<DmNotifications> getDmNotifications() {
        return dmNotifications;
    }

    public void setDmNotifications(List<DmNotifications> dmNotifications) {
        this.dmNotifications = dmNotifications;
    }
}
