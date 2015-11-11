package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ItemDAO;
import com.tiptech.tipqadatamodel.domain.SnUpperLevel;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ItemApprovalService {

    @Autowired
    private ItemDAO itemApprovalDAO;

    public List<ItemApprovalResponse> getItemApprovals(ItemApprovalRequest itemApprovalRequest) {
        List<SnUpperLevel> snUpperLevelList = itemApprovalDAO.getItemApprovalResponse(itemApprovalRequest);
        Map resultMap = new HashMap();
        for (SnUpperLevel snUpperLevel : snUpperLevelList) {
            resultMap.put("serialNumber", snUpperLevel.getUlSerialNumber());
        }

        List<ItemApprovalResponse> itemApprovalResponseList = new ArrayList(snUpperLevelList.size());
        for (SnUpperLevel snUpperLevel : snUpperLevelList) {
            ItemApprovalResponse itemApprovalResponse = new ItemApprovalResponse();
            itemApprovalResponse.setSerialNumber(snUpperLevel.getUlSerialNumber());
            if (resultMap.containsValue(snUpperLevel.getUlSerialNumber())) {
                itemApprovalResponse.setResult("Y");
            } else {
                itemApprovalResponse.setResult("N");
            }
            itemApprovalResponseList.add(itemApprovalResponse);
        }
        return itemApprovalResponseList;
    }

}
