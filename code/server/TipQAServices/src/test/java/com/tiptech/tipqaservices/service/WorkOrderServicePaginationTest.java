package com.tiptech.tipqaservices.service;

import static org.mockito.Mockito.*;
import static org.mockito.Mockito.lenient;
import static org.mockito.ArgumentMatchers.*;
import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import static org.assertj.core.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.tiptech.tipqaservices.test.BaseServiceTest;
import com.tiptech.tipqaservices.dto.*;
import com.tiptech.tipqadatamodel.dao.WorkOrderDAO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryResponseDTO;
import com.tiptech.tipqadatamodel.dto.WorkOrderQueryRequestDTO;
import com.tiptech.tipqaservices.service.UserInfo;
import com.tiptech.tipqaservices.service.BusinessUnitService;

import java.util.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("WorkOrderService Pagination Tests")
class WorkOrderServicePaginationTest extends BaseServiceTest {


}