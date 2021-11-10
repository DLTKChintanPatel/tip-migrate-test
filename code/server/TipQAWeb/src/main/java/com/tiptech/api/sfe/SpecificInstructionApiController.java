// LINT_TAG 20AFA0A41AF248E216144755C9A0306BEF04BA3C20C53278A75F8FDF38B2CD77
package com.tiptech.api.sfe;

import com.tiptech.tipqadatamodel.dto.SFEInstructionDataApiRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpecificInstructionQueryResponseDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import com.tiptech.tipqaservices.dto.SaveSpecificInstructionApiRequestDTO;
import com.tiptech.tipqaservices.service.ShopFloorService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "SpecificInstructionControllerAPI")
public class SpecificInstructionApiController {
    final static Logger logger = LogManager.getLogger(SpecificInstructionApiController.class);

    @Autowired
    ShopFloorService shopFloorService;

    @RequestMapping(value = "/api/createOrUpdateSpecificInstruction", method = RequestMethod.PUT)
    public SpecificInstructionQueryResponseDTO saveOrUpdateSpecificInstructionFromAPI(@RequestBody SaveSpecificInstructionApiRequestDTO request){
        SpecificInstructionQueryResponseDTO response = null;
        try {
            if(request.validate()) {
                response = shopFloorService.saveOrUpdateSpecificInstructionFromAPI(request);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SpecificInstructionQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

    @RequestMapping(value = "/api/querySpecificInstruction", method = RequestMethod.PUT)
    public SpecificInstructionQueryResponseDTO querySpecificInstruction(@RequestBody SFEInstructionDataApiRequestDTO request){
        SpecificInstructionQueryResponseDTO response = null;
        try {
            if(request.validate()) {
                response = shopFloorService.getSpecificInstructionQueryResultApi(request);
            }
        } catch (Throwable e) {
            logger.error(e.getMessage(), e);
            response = new SpecificInstructionQueryResponseDTO();
            response.setMessage(e.getMessage());
            response.setMessageType(EnumTypes.MESSAGE_TYPE.ERROR);
        }

        return response;
    }

}
