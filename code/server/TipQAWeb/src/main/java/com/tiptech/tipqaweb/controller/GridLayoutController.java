//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaweb.controller;

import com.tiptech.tipqaweb.dto.GetGridLayoutRequestDTO;
import com.tiptech.tipqaweb.dto.GridLayoutDTO;
import com.tiptech.tipqaweb.dto.SetGridLayoutResponseDTO;
import com.tiptech.tipqaweb.service.GridLayoutService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class GridLayoutController {

    @Autowired
    private GridLayoutService gridLayoutService;
    
    @RequestMapping(value = "/getGridLayout", method = RequestMethod.PUT)
    public GridLayoutDTO getGridLayout(@RequestBody GetGridLayoutRequestDTO req) throws Exception{
        GridLayoutDTO gridLayoutDTO = gridLayoutService.getGridLayout(req);
        return gridLayoutDTO;
    }
    
    @RequestMapping(value = "/setGridLayout", method = RequestMethod.PUT)
    public SetGridLayoutResponseDTO setGridLayout(@RequestBody GridLayoutDTO layout) throws Exception{
        SetGridLayoutResponseDTO setGridLayoutResponseDTO = gridLayoutService.setGridLayout(layout);
        return setGridLayoutResponseDTO;
    }
}
