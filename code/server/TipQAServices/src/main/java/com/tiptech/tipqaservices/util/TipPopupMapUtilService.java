package com.tiptech.tipqaservices.util;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupRequestDTO;
import com.tiptech.tipqadatamodel.dto.TipPopupResponseDTO;
import com.tiptech.tipqaservices.service.NonconformanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service(value = "TipPopupMapUtilService")
@Scope("singleton")
public class TipPopupMapUtilService {
    @Autowired
    private NonconformanceService nonconformanceService;
    public Map<String, String> getCommonNcPopupDataFetchMap(TipPopupRequestDTO request) {
        return new HashMap<String, String>() {{
            put("ncLetter", request.getLetter());
            put("businessUnit", request.getBusinessUnit());
            // Add more NC popup data fetch map entries as needed.
        }};
    }

    public Map<Long, Function<TipPopupRequestDTO, TipPopupResponseDTO>> getTipPopupDataFetchFunctionMap() {
        return new HashMap<Long, Function<TipPopupRequestDTO, TipPopupResponseDTO>>() {{
            put(11L, nonconformanceService::getNcCaPopupData);
            // Add more Tip popup data fetch function map entries as needed.
        }};
    }
    public Map<Long, Function<TipPopupResponseDTO, BaseDTO>> getTipPopupDataSaveFunctionMap() {
        return new HashMap<Long, Function<TipPopupResponseDTO, BaseDTO>>() {{
            put(11L, nonconformanceService::saveNcCaPopupData);
            // Add more Tip popup data save function map entries as needed.
        }};
    }
}
