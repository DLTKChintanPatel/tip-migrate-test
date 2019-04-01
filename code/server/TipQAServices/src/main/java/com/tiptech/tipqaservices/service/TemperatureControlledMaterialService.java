// LINT_TAG 370991072A49CB06AB5ABEBE641FB7D1E6F330561963DED493D91A312A489F00
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.TemperatureControlledMaterialDAO;
import com.tiptech.tipqadatamodel.domain.ImSetup;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqaservices.dto.ImSetupListResponseDTO;
import com.tiptech.tipqaservices.dto.SaveImSetupRequestDTO;
import java.io.IOException;
import java.security.InvalidParameterException;
import java.sql.SQLException;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.context.annotation.Scope;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service(value = "TemperatureControlledMaterialService")
@Scope("singleton")
public class TemperatureControlledMaterialService {

    final static Logger logger = LogManager.getLogger(TemperatureControlledMaterialService.class);

    @Autowired
    BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private MemoService memoService;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private TemperatureControlledMaterialDAO temperatureControlledMaterialDAO;

    public ImSetupListResponseDTO getImSetupRevisionList(BaseRequestDTO req) {
        ImSetupListResponseDTO response = new ImSetupListResponseDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        response.setImSetupList(temperatureControlledMaterialDAO.getImSetupRevisionList(buList));
        return response;
    }

    public SaveImSetupRequestDTO saveImSetup(SaveImSetupRequestDTO req) throws SQLException, InvalidParameterException, IOException {
        SaveImSetupRequestDTO response = new SaveImSetupRequestDTO();
        List<String> buList = businessUnitService.getBusinessUnitList(req.getBusinessUnit());
        ImSetup imSetup = req.getImSetup();
        imSetup.setRevision(temperatureControlledMaterialDAO.getMaxImSetupRevision(req.getBusinessUnit()) + 1);
        imSetup.setImSetupPk(0L);
        imSetup.setBusinessUnit(req.getBusinessUnit());
        imSetup.setRevisedBy(userInfo.getLoginId());
        imSetup.setRevisionDate(dateUtils.getCurrentDBDate());
        if(!StringHelper.isNullorEmpty(req.getCommentText())) {
            imSetup.setCommentsMtsn(memoService.saveMemoHtml("TCM", req.getBusinessUnit(), req.getCommentText(), null));
        }
        temperatureControlledMaterialDAO.saveObject(imSetup);
        response.setImSetup(temperatureControlledMaterialDAO.getImSetupByRevision(imSetup.getRevision(), buList));
        return response;
    }

}
