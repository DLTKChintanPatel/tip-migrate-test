package com.tiptech.tipqaweb.service;

import com.tiptech.tipqadatamodel.dao.MemosDAO;
import com.tiptech.tipqadatamodel.domain.facade.MemoTextIntfc;
import com.tiptech.tipqaweb.dto.MemoRequestDTO;
import com.tiptech.tipqaweb.dto.MemoResponseDTO;
import java.io.IOException;
import java.io.InputStream;
import java.io.StringWriter;
import org.apache.commons.beanutils.BeanUtils;
import org.apache.commons.io.IOUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service
@Scope("singleton")
public class MemoService {

    final static Logger logger = LogManager.getLogger(MemoService.class);

    @Autowired
    private MemosDAO memosDAO;

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit) {
        logger.debug("Getting memo text.");
        return getMemoText(req, businessUnit, false);
    }

    public MemoResponseDTO getMemoText(MemoRequestDTO req, String businessUnit, boolean useHistory) {

        MemoTextIntfc memoTextIntfc = memosDAO.getMemoText(businessUnit, req.getModuleType(), req.getrStatus(), req.getMtsn(), useHistory);
        MemoResponseDTO memoResponseDTO = new MemoResponseDTO();
        try {
            BeanUtils.copyProperties(memoResponseDTO, memoTextIntfc);
        } catch (Exception e) {
            // Add error handling
            logger.error(e.getMessage(), e);
        }

        if (memoTextIntfc != null && memoTextIntfc.getMemoText() != null) {
            InputStream in  = null;
            try {

                in = memoTextIntfc.getMemoText().getAsciiStream();
                StringWriter w = new StringWriter();
                IOUtils.copy(in, w);
                String clobAsString = w.toString();
                memoResponseDTO.setText(w.toString());
            } catch (Exception e) {
                // add error handling
                logger.error(e.getMessage(), e);
            } finally {
                if(in != null) {
                    try {
                        in.close();
                    } catch (IOException ex) {
                        logger.error(ex);
                    }
                }
            }
        }
        return memoResponseDTO;
    }

    public long saveMemo(String moduleType, String businessUnit, String text, Long mtsn) {
        mtsn = memosDAO.updateMemo(moduleType, text, businessUnit, mtsn);
        return mtsn;
    }

    public MemoResponseDTO getMemoHistText(MemoRequestDTO request) throws Exception {
        MemoResponseDTO response = new MemoResponseDTO();
        if (request.getMtsn() < 1) {
            response.setText("");
        } else {
            String moduleType = request.getModuleType();
            String businessUnit = request.getBusinessUnit();
            long mtsn = request.getMtsn();
            //DAO expects null if empty.
            if ("".equals(moduleType)) {
                moduleType = null;
            }
            if ("".equals(businessUnit)) {
                businessUnit = null;
            }
            response.setText(memosDAO.getMemoHistText(moduleType, businessUnit, mtsn));
        }
        return response;
    }
}
