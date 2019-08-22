// LINT_TAG BAE32696FA1DC3DE7527D4804C19E1122FBC4CEAD558FF514194D0BC685FFECB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.dto.AgentInfoDTO;
import com.tiptech.tipqadatamodel.util.*;
import com.tiptech.tipqadatamodel.util.EnumTypes.MRP_TYPE;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.annotation.PostConstruct;
import javax.annotation.PreDestroy;


/**
 * @author mob
 */
@Repository(value = "InterfaceTipQaToOracleDAO")
@Transactional
public class InterfaceTipQaToOracleDAO extends InterfaceERPToTipQaDAO {

    final static Logger logger = LogManager.getLogger(InterfaceTipQaToOracleDAO.class);

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private InterfaceDAO interfaceDAO;

    @Autowired
    private AgentLog agentLog;

    @Autowired
    private BusinessUnitDAO businessUnitDAO;

    @Autowired
    private GSerialAssignDAO serialAssignDAO;
    
    @Autowired
    private ItemDAO itemDAO;

    @PostConstruct
    public void getEBSConnection() throws Exception {
        getEBSConnection(MRP_TYPE.ORACLE);
    }

    @PreDestroy
    public void destroy() {
        HostConnectionUtils.destroyConnectionFactories();
    }

    public Boolean processAgentASL(AgentInfoDTO agentInfo, long logId) throws Exception {
        return true;
    }
}
