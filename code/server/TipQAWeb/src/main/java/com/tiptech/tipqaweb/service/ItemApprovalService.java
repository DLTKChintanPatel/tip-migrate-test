package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.ItemApprovalDAO;
import com.tiptech.tipqadatamodel.dto.ItemApprovalRequest;
import com.tiptech.tipqadatamodel.dto.ItemApprovalResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class ItemApprovalService {
    
    @Autowired
    private ItemApprovalDAO itemApprovalDAO ;
    /* Ben
    public ItemApprovalResponse getItemApproval(ItemApprovalRequest itemApprovalRequest) {
        ItemApprovalResponse itemApprovalResponse = itemApprovalDAO.getItemApprovals(itemApprovalRequest);
        return itemApprovalResponse;
    }
    */
}
