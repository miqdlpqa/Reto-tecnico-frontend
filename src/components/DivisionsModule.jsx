import React, { useState, useEffect, useRef } from 'react';
import {
  Table,
  Modal,
  Form,
  Input,
  message,
  Select,
  Empty,
  Checkbox,
  Dropdown,
  Drawer
} from 'antd';
import {
  SearchOutlined,
  MoreOutlined
} from '@ant-design/icons';
import {
  getAllDivisions,
  getDivisionById,
  createDivision,
  updateDivision,
  deleteDivision,
  getSubdivisions
} from '../services/divisionService';

import subdivisionAddIcon from '../assets/images/añadir.png';

const DivisionsModule = ({ onRegisterCreateAction }) => {
  const [divisions, setDivisions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form] = Form.useForm();
  const [searchColumn, setSearchColumn] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [filterSearchName, setFilterSearchName] = useState('');
  const [filterSearchParent, setFilterSearchParent] = useState('');
  const [filterSearchLevel, setFilterSearchLevel] = useState('');
  const [filteredNameValues, setFilteredNameValues] = useState([]);
  const [filteredParentValues, setFilteredParentValues] = useState([]);
  const [filteredLevelValues, setFilteredLevelValues] = useState([]);
  const [viewMode, setViewMode] = useState('listado');
  const didLoadRef = useRef(false);
  const [subdivisions, setSubdivisions] = useState([]);
  const [subdivisionsLoading, setSubdivisionsLoading] = useState(false);
  const [subdivisionDrawerVisible, setSubdivisionDrawerVisible] = useState(false);
  const [selectedDivisionForSub, setSelectedDivisionForSub] = useState(null);

  useEffect(() => {
    if (didLoadRef.current) return;
    didLoadRef.current = true;
    loadDivisions();
  }, []);
  
  useEffect(() => {
    if (onRegisterCreateAction) {
      onRegisterCreateAction(() => handleCreateClick);
    }

    return () => {
      if (onRegisterCreateAction) {
        onRegisterCreateAction(null);
      }
    };
  }, [onRegisterCreateAction]);

  const loadDivisions = async () => {
    setLoading(true);
    try {
      const responseData = await getAllDivisions();
      
      let divisionsArray = [];
      
      if (Array.isArray(responseData)) {
        divisionsArray = responseData;
      } else if (responseData && typeof responseData === 'object') {
        if (Array.isArray(responseData.data)) {
          divisionsArray = responseData.data;
        } else if (Array.isArray(responseData.divisions)) {
          divisionsArray = responseData.divisions;
        } else if (Array.isArray(responseData.items)) {
          divisionsArray = responseData.items;
        } else {
          console.warn('Estructura de respuesta inesperada:', responseData);
          divisionsArray = [];
        }
      }
      
      setDivisions(Array.isArray(divisionsArray) ? divisionsArray : []);
    } catch (error) {
      message.error('Error al cargar divisiones');
      console.error('Error:', error);
      setDivisions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateClick = () => {
    setIsEditing(false);
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleCreateSubdivisionClick = (record) => {
    setIsEditing(false);
    setEditingId(null);
    form.resetFields();

    form.setFieldsValue({
      parent_id: record.id,
    });

    setIsModalVisible(true);
  };

  const handleEditClick = async (record) => {
    setIsEditing(true);
    setEditingId(record.id);
    try {
      const data = await getDivisionById(record.id);
      form.setFieldsValue(data);
      setIsModalVisible(true);
    } catch (error) {
      message.error('Error al cargar división');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const payload = {
        ...values,
        parent_id: values.parent_id ?? null,
      };

      delete payload.parentDivision;

      console.log('PAYLOAD FINAL:', payload);

      if (isEditing) {
        await updateDivision(editingId, payload);
        message.success('División actualizada correctamente');
      } else {
        await createDivision(payload);
        message.success('División creada correctamente');
      }

      setIsModalVisible(false);
      form.resetFields();
      loadDivisions();
    } catch (error) {
      message.error('Error al guardar la división');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewSubdivisions = async (record) => {
    setSelectedDivisionForSub(record);
    setSubdivisionDrawerVisible(true);
    setSubdivisionsLoading(true);

    try {
      console.log("Cargando subdivisiones de:", record.id);

      const responseData = await getSubdivisions(record.id);

      console.log("Respuesta subdivisiones:", responseData);

      setSubdivisions(responseData || []);

    } catch (error) {
      console.error("ERROR REAL:", error);
      message.error('Error al cargar subdivisiones');
      setSubdivisions([]);
    } finally {
      setSubdivisionsLoading(false);
    }
  };

  

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await deleteDivision(id);
      message.success('División eliminada correctamente');
      await loadDivisions();
    } catch (error) {
      console.error('Error:', error);
      message.error('Hubo un error, pero intentaremos refrescar');
      try {
        await loadDivisions();
      } catch (reloadError) {
        message.error('Error al refrescar los datos');
      }
    } finally {
      setLoading(false);
    }
  };
  const getParentDivisionName = (parentId) => {
    if (!parentId) return '-';
    const parentDiv = divisions.find(d => d.id === parentId);
    return parentDiv ? parentDiv.name : `-`;
  };

  const filteredDivisions = divisions.filter((division) => {
    if (!searchText) return true;
    if (!searchColumn) return true;
    if (searchColumn === 'parent_id') {
      const parentName = getParentDivisionName(division.parent_id);
      return parentName.toLowerCase().includes(searchText.toLowerCase());
    }

    const fieldValue = String(division[searchColumn] || '')
      .toLowerCase();
    return fieldValue.includes(searchText.toLowerCase());
  });

  const createCustomFilterDropdown = (columnKey, searchValue, setSearchValue, filteredValuesState, setFilteredValuesState, allValues) => {
    return {
      filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
        const filtered = allValues.filter((v) => String(v).toLowerCase().includes(searchValue.toLowerCase()));
        return (
          <div style={{ padding: '8px', minWidth: '200px' }}>
            <Input
              placeholder={`Buscar ${columnKey}...`}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              style={{ width: '100%', marginBottom: '8px' }}
            />
            <div style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '8px', border: '1px solid #f0f0f0', padding: '4px' }}>
              {filtered.length > 0 ? (
                filtered.map((value) => (
                  <div key={value} style={{ marginBottom: '4px', padding: '4px' }}>
                    <Checkbox
                      checked={filteredValuesState.includes(value)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFilteredValuesState([...filteredValuesState, value]);
                        } else {
                          setFilteredValuesState(filteredValuesState.filter((k) => k !== value));
                        }
                      }}
                    >
                      {String(value)}
                    </Checkbox>
                  </div>
                ))
              ) : (
                <div style={{ padding: '8px', textAlign: 'center', color: '#999' }}>Sin resultados</div>
              )}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '6px'
              }}
            >
              <button
                type="button"
                className="filter-link-btn"
                onClick={() => {
                  confirm();
                }}
              >
                OK
              </button>

              <button
                type="button"
                className="filter-link-btn"
                onClick={() => {
                  setSearchValue('');
                  setFilteredValuesState([]);
                  clearFilters?.();
                }}
              >
                Reiniciar
              </button>
            </div>
          </div>
        );
      },
    };
  };

  const getSubdivisionsCount = (divisionId) => {
    return divisions.filter((d) => d.parent_id === divisionId).length;
  };

  

  const columns = [
    {
      title: 'División',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => String(a.name).localeCompare(String(b.name)),
      sortDirections: ['ascend', 'descend'],
      ...createCustomFilterDropdown('División', filterSearchName, setFilterSearchName, filteredNameValues, setFilteredNameValues, [...new Set(divisions.map(d => d.name))]),
      filteredValue: filteredNameValues,
      onFilter: (value, record) => filteredNameValues.includes(record.name),
    },
    {
      title: 'División Superior',
      dataIndex: 'parent_id',
      key: 'parent_id',
      render: (parent_id) => getParentDivisionName(parent_id),
      sorter: (a, b) => {
        const nameA = getParentDivisionName(a.parent_id);
        const nameB = getParentDivisionName(b.parent_id);
        return nameA.localeCompare(nameB);
      },
      sortDirections: ['ascend', 'descend'],
      ...createCustomFilterDropdown('División Superior', filterSearchParent, setFilterSearchParent, filteredParentValues, setFilteredParentValues, [...new Set(divisions.map(d => getParentDivisionName(d.parent_id)))].filter(name => name !== '-')),
      filteredValue: filteredParentValues,
      onFilter: (value, record) => filteredParentValues.includes(getParentDivisionName(record.parent_id)),
    },
    {
      title: 'Colaboradores',
      dataIndex: 'collaborators',
      key: 'collaborators',
      sorter: (a, b) => (a.collaborators || 0) - (b.collaborators || 0),
      sortDirections: ['ascend', 'descend'],
    },
    {
      title: 'Nivel',
      dataIndex: 'level',
      key: 'level',
      sorter: (a, b) => (a.level || 0) - (b.level || 0),
      sortDirections: ['ascend', 'descend'],
      ...createCustomFilterDropdown('Nivel', filterSearchLevel, setFilterSearchLevel, filteredLevelValues, setFilteredLevelValues, [...new Set(divisions.map(d => d.level))]),
      filteredValue: filteredLevelValues,
      onFilter: (value, record) => filteredLevelValues.includes(record.level),
    },
    {
    title: 'Subdivisiones',
    dataIndex: 'subdivisions',
    key: 'subdivisions',
    render: (_, record) => (
      <div className="subdivisions-cell">
        <button
          type="button"
          className="subdivisions-count-btn"
          onClick={() => handleViewSubdivisions(record)}
        >
          {getSubdivisionsCount(record.id)}
        </button>

        <button
          type="button"
          className="subdivision-add-btn"
          onClick={() => handleCreateSubdivisionClick(record)}
          title="Agregar subdivisión"
        >
          <img src={subdivisionAddIcon} alt="Agregar subdivisión" />
        </button>
      </div>
    ),
    sorter: (a, b) => getSubdivisionsCount(a.id) - getSubdivisionsCount(b.id),
    sortDirections: ['ascend', 'descend'],
  },
    {
      title: 'Embajador',
      dataIndex: 'ambassador',
      key: 'ambassador',
    },
    {
    title: '',
    key: 'actions',
    width: 56,
    align: 'center',
    render: (_, record) => {
      const actionMenu = {
        items: [
          {
            key: 'edit',
            label: 'Editar',
            onClick: () => handleEditClick(record),
          },
          {
            key: 'delete',
            label: 'Eliminar',
            onClick: () => handleDelete(record.id),
            danger: true,
          },
        ],
      };

      return (
        <Dropdown menu={actionMenu} trigger={['click']}>
          <button
            type="button"
            className="row-actions-btn"
            title="Acciones"
          >
            <MoreOutlined />
          </button>
        </Dropdown>
      );
    },
  },
    
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div className="divisions-toolbar">
        <div className="divisions-toolbar-left">
         <div className="list-tree-buttons">
          <button
            className={`view-button ${viewMode === 'listado' ? 'active' : ''}`}
            onClick={() => setViewMode('listado')}
          >
            Listado
          </button>
          <button
            className={`view-button ${viewMode === 'arbol' ? 'active' : ''}`}
            onClick={() => setViewMode('arbol')}
          >
            Árbol
          </button>
        </div>
        </div>

        <div className="divisions-toolbar-right">
          <Select
            value={searchColumn}
            onChange={setSearchColumn}
            className="toolbar-select"
            options={[
              { label: 'Division', value: 'name' },
              { label: 'División Superior', value: 'parent_id' },
              { label: 'Embajador', value: 'ambassador' },
            ]}
            placeholder="Columnas"
            allowClear
          />

          <Input
            placeholder="Buscar"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            allowClear
            className="toolbar-search"
            suffix={<SearchOutlined style={{ color: '#999' }} />}
          />
        </div>
      </div>

      {viewMode === 'listado' ? (
        <div className="divisions-table-wrapper">
          <Table
            columns={columns}
            dataSource={filteredDivisions}
            loading={loading}
            rowKey="id"
            expandable={{
              showExpandColumn: false,
              expandIcon: () => null,
            }}
            pagination={{
              pageSize: 10,
              showSizeChanger: true,
              showTotal: (total) => `Total: ${total} divisiones`,
            }}
            locale={{
              emptyText: (
                <Empty description="No hay divisiones disponibles" />
              ),
            }}
            rowSelection={{
              selectedRowKeys,
              onChange: setSelectedRowKeys,
              type: 'checkbox',
            }}
          />
        </div>
      ) : (
        <div className="empty-tab">
          <p>Vista en Árbol - Próximamente</p>
        </div>
      )}

      <Modal
        title={isEditing ? 'Editar División' : 'Nueva División'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
        }}
        okText={isEditing ? 'Actualizar' : 'Crear'}
        cancelText="Cancelar"
      >
        <Form
          form={form}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item
            name="name"
            label="Nombre de la División"
            rules={[
              { required: true, message: 'Por favor ingresa el nombre' },
            ]}
          >
            <Input placeholder="Ej: Dirección General" />
          </Form.Item>

         <Form.Item
          name="parent_id"
          label="División Superior"
          
        >
          <Select
            placeholder="Selecciona una división superior"
            allowClear
            options={divisions
              .filter((d) => d.id !== editingId)
              .map((d) => ({
                label: d.name,
                value: d.id,
              }))}
          />
        </Form.Item>

          <Form.Item
            name="level"
            label="Nivel"
            rules={[]}
          >
            <Input type="number" placeholder="Ej: 1" />
          </Form.Item>

          <Form.Item
            name="collaborators"
            label="Colaboradores"
            rules={[]}
          >
            <Input type="number" placeholder="Cantidad de colaboradores" />
          </Form.Item>

          <Form.Item
            name="ambassador"
            label="Embajador"
            rules={[]}
          >
            <Input placeholder="Nombre del embajador" />
          </Form.Item>
        </Form>
      </Modal>
      <Drawer
        title={`Subdivisiones: ${selectedDivisionForSub?.name || ''}`}
        onClose={() => {
          setSubdivisionDrawerVisible(false);
          setSubdivisions([]);
        }}
        open={subdivisionDrawerVisible}
      >
        <Table
          columns={[
            {
              title: 'Nombre',
              dataIndex: 'name',
              key: 'name',
            },
            {
              title: 'Colaboradores',
              dataIndex: 'collaborators',
              key: 'collaborators',
            },
            {
              title: 'Embajador',
              dataIndex: 'ambassador',
              key: 'ambassador',
            },
          ]}
          dataSource={subdivisions}
          loading={subdivisionsLoading}
          rowKey="id"
          pagination={false}
          locale={{
            emptyText: <Empty description="No hay subdivisiones" />,
          }}
        />
      </Drawer>
    </div>
  );
};

export default DivisionsModule;
