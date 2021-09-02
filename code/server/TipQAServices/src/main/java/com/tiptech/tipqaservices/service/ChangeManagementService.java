// LINT_TAG F3B484F01FC3A8590A7B6D7E7CB7BD41CA094CCCA0739F62878F5F763755FA85
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.dao.CmTypeDAO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

@Service(value = "ChangeManagementService")
@Scope("singleton")
public class ChangeManagementService {

    final static Logger logger = LogManager.getLogger(ChangeManagementService.class);

    @Autowired
    private BusinessUnitService businessUnitService;

    @Autowired
    private DateUtils dateUtils;

    @Autowired
    private UserInfo userInfo;

    @Autowired
    private CmTypeDAO cmTypeDAO;
}
