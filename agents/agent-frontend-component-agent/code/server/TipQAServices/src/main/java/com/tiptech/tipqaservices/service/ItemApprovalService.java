package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import com.tiptech.tipqaservices.util.DebugUtility;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ItemApprovalService")
@Scope("singleton")
public class ItemApprovalService {

    @Autowired
    private ItemDAO itemApprovalDAO;

    public List<ItemApprovalResponse> getItemApprovals(ItemApprovalRequest itemApprovalRequest) {
        if (isNull(itemApprovalRequest) || isNull(itemApprovalRequest.getSerials())){
            throw new IllegalArgumentException(DebugUtility.objToString(itemApprovalRequest, ItemApprovalRequest.class));
        }
        
        List<SnUpperLevel> snUpperLevelList = itemApprovalDAO.getSnUpperLevelList(itemApprovalRequest);
        List<String> serials = new ArrayList(snUpperLevelList.size());
        
        //Add serial numbers that are Device Approved to resultMap
        for (SnUpperLevel snUpperLevel : snUpperLevelList) {
            serials.add(snUpperLevel.getUlSerialNumber());
        }
        
        //With all the serial numbers passed in, match with the serial numbers
        // returned from the DeviceApproval query.  If there is a match mark as Y.
        // If no match mark as N.
        List<ItemApprovalResponse> itemApprovalResponseList = new ArrayList(snUpperLevelList.size());
        for (String serialNumber : itemApprovalRequest.getSerials()) {
            ItemApprovalResponse itemApprovalResponse = new ItemApprovalResponse();
            itemApprovalResponse.setSerialNumber(serialNumber);
            if (serials.contains(serialNumber)) {
                itemApprovalResponse.setResult("Y");
            } else {
                itemApprovalResponse.setResult("N");
            }
            itemApprovalResponseList.add(itemApprovalResponse);
        }

        return itemApprovalResponseList;
    }

}
