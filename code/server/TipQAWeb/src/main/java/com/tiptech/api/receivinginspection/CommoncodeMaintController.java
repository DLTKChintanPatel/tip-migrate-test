package com.tiptech.api.receivinginspection;

import com.tiptech.api.nonconformance.NonconformanceController;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListRequestDTO;
import com.tiptech.tipqadatamodel.dto.ClauseCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.CommCodeListResponseDTO;
import com.tiptech.tipqadatamodel.dto.ListCommCodeRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListRequestDTO;
import com.tiptech.tipqadatamodel.dto.PartGroupListResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.service.CommonCodeMaintService;
import com.tiptech.tipqaservices.service.ReceivingInspectionCodeMaintenanceService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "CommoncodeMaintControllerAPI")
public class CommoncodeMaintController {
    final static Logger logger = LogManager.getLogger(NonconformanceController.class);

    @Autowired
    private CommonCodeMaintService commonCodeMaintService;


}
