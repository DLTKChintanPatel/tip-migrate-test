//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaservices.dto.GetGridLayoutRequestDTO;
import com.tiptech.tipqaservices.dto.GridConfigDTO;
import com.tiptech.tipqaservices.dto.GridConfigDeleteRequestDTO;
import com.tiptech.tipqaservices.dto.GridConfigDeleteResponseDTO;
import com.tiptech.tipqaservices.dto.GridConfigListDTO;
import com.tiptech.tipqaservices.dto.GridConfigUpdateResponseDTO;
import com.tiptech.tipqaservices.dto.GridLayoutDTO;
import com.tiptech.tipqaservices.dto.SetGridLayoutResponseDTO;
import com.tiptech.tipqaservices.service.GridLayoutService;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController(value = "GridLayoutController")
public class GridLayoutController {

    final static Logger logger = LogManager.getLogger(GridLayoutController.class);
    
    @Autowired
    private GridLayoutService gridLayoutService;
    
    @RequestMapping(value = "/getGridLayout", method = RequestMethod.PUT)
    public GridLayoutDTO getGridLayout(@RequestBody GetGridLayoutRequestDTO req){
        try {    
            GridLayoutDTO gridLayoutDTO = gridLayoutService.getGridLayout(req);
            return gridLayoutDTO;
        } catch (Exception e) {
            System.out.println(req.toString());
            logger.error(e.getMessage(), e);
            GridLayoutDTO response = new GridLayoutDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/setGridLayout", method = RequestMethod.PUT)
    public SetGridLayoutResponseDTO setGridLayout(@RequestBody GridLayoutDTO layout){
        try {
            SetGridLayoutResponseDTO setGridLayoutResponseDTO = gridLayoutService.setGridLayout(layout);
            return setGridLayoutResponseDTO;
        } catch (Exception e) {
            System.out.println(layout.toString());
            logger.error(e.getMessage(), e);
            SetGridLayoutResponseDTO response = new SetGridLayoutResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    
    @RequestMapping(value = "/getGridConfigList", method = RequestMethod.PUT)
    public GridConfigListDTO getGridConfigList(@RequestBody GetGridLayoutRequestDTO req){
        try {    
            GridConfigListDTO gridConfigs = gridLayoutService.getGridConfigList(req);
            return gridConfigs;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            GridConfigListDTO response = new GridConfigListDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/deleteGridConfig", method = RequestMethod.PUT)
    public GridConfigDeleteResponseDTO deleteGridConfig(@RequestBody GridConfigDeleteRequestDTO req){
        try {    
            GridConfigDeleteResponseDTO response = gridLayoutService.deleteGridConfig(req);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            GridConfigDeleteResponseDTO response = new GridConfigDeleteResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
    
    @RequestMapping(value = "/updateGridLayout", method = RequestMethod.PUT)
    public GridConfigUpdateResponseDTO updateGridLayout(@RequestBody GridConfigDTO request){
        try {
            GridConfigUpdateResponseDTO response = gridLayoutService.updateGridConfig(request);
            return response;
        } catch (Exception e) {
            logger.error(e.getMessage(), e);
            GridConfigUpdateResponseDTO response = new GridConfigUpdateResponseDTO();
            response.setMessage("Service failed due to unexpected exception.");
            return response;
        }
    }
}
