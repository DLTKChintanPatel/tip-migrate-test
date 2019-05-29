// LINT_TAG C4BC89282AB1E70D6A294E5EB7C57A5488A207C02E5273AB9950FF27C62E9393
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GCommCode;
import com.tiptech.tipqadatamodel.domain.StgCommCode;
import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.io.IOException;
import java.sql.SQLException;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author mob
 */
@Repository(value = "InterfaceToTipQaDAO")
@Transactional
public class InterfaceToTipQaDAO {
    
    final static Logger logger = LogManager.getLogger(InterfaceToTipQaDAO.class);

    @Autowired
    private GCommCodeDAO gCommCodeDAO;

    @Autowired
    private StgCommCodeDAO stgCommCodeDAO;
    
    public Boolean processAgentCommodity(String businessUnit, AgentInfoDTO agentInfo)
            throws SQLException, IOException, Exception {
        Boolean response = false;
        
        //OracleToQAOptions agentOptions = agentInfo.getInterfaceOptions().oracleToQAOptions;
        
        List<StgCommCode> stgCommodities = stgCommCodeDAO.getCommodities(businessUnit);
        for (StgCommCode stgCommodity : stgCommodities) {
            GCommCode commodity = gCommCodeDAO.getCommodityCode(businessUnit, stgCommodity.getCommRefNum());
            Boolean newRecord = !(commodity.getGCommCodePk() > 0L);
            if ("A".equals(commodity.getRStatus())) {
                if ((newRecord) || (!StringHelper.isNullorEmpty(stgCommodity.getCommDesc()) && !(stgCommodity.getCommDesc().equals(commodity.getCommDesc())))) {
                    commodity.setCommDesc(stgCommodity.getCommDesc());
                }
                commodity.setHostLastImportDate(stgCommodity.getHostLastImportDate());
                commodity.setHostMrpType(stgCommodity.getHostMrpType());
                commodity.setHostOrganization(stgCommodity.getHostOrganization());

                response = gCommCodeDAO.updateSaveCommodityCode(commodity, newRecord);
                stgCommodity.setTransType(response ? "C" : "E");
                response = stgCommCodeDAO.saveCommodityCode(stgCommodity, false);
            }
        }
        logger.debug("Completed InterfaceToTipQaDAO");
        
        return response;
    }
    

}
