package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqaweb.dto.MemoRequestDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import java.io.InputStream;
import java.io.StringWriter;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.io.IOUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class MemoService {

    @Autowired
    private MemosDAO memosDAO;

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit) {
        return getMemoText(req, businessUnit, false);
    }

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit, boolean useHistory) {
        MemoTextIntfc memoTextIntfc = memosDAO.getMemoText(businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn(), useHistory);
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        try {
            BeanUtils.copyProperties(memoResponseDTO, memoTextIntfc);
        } catch (Exception e) {
            // Add error handling
        }

        try {
            InputStream in = memoTextIntfc.getMemoText().getAsciiStream();
            StringWriter w = new StringWriter();
            IOUtils.copy(in, w);
            String clobAsString = w.toString();
            memoResponseDTO.setText(w.toString());
        } catch (Exception e) {
            // add error handling
        }
        return memoResponseDTO;
    }
}
