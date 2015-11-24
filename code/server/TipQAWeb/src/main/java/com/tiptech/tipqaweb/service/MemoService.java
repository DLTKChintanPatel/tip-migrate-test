package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqaweb.dto.MemoRequestDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import java.util.HashSet;
import java.util.Set;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class MemoService {

    @Autowired
    private MemosDAO memosDAO;

    public MemoResponseDTO getMemoText(MemoRequestDTO req) {
        String text = memosDAO.getMemoText(req.getBusinessUnit(), req.getModuleType(), req.getrStatus(), req.getMtsn());
        MemoResponseDTO resp = new MemoResponseDTO();
        resp.setText(text);
        return resp;
    }
}
