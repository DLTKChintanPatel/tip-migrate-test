package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqaweb.dto.MemoRequestDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class MemoService {

    @Autowired
    private MemosDAO memosDAO;

    public MemoResponseDTO getMemoText(MemoRequestDTO req) {
        return getMemoText(req, false);
    }

    public MemoResponseDTO getMemoText(MemoRequestDTO req, boolean useHistory) {
        String text = memosDAO.getMemoText(req.getBusinessUnit(), req.getModuleType(), req.getrStatus(), req.getMtsn(), useHistory);
        MemoResponseDTO resp = new MemoResponseDTO();
        resp.setText(text);
        return resp;
    }
    
    public MemoResponseDTO getMemoHistText(MemoRequestDTO request) throws Exception{
        MemoResponseDTO response = new MemoResponseDTO();
        if (request.getMtsn() < 1){
            response.setText("");
        } else {
            String moduleType = request.getModuleType();
            String businessUnit = request.getBusinessUnit();
            long mtsn = request.getMtsn();
            //DAO expects null if empty.
            if ("".equals(moduleType)) moduleType = null;
            if ("".equals(businessUnit)) businessUnit = null;
            response.setText(memosDAO.getMemoHistText(moduleType, businessUnit, mtsn));
        }
        return response;
    }
}
