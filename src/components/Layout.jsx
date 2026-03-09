import React, { useState } from 'react';
import { Layout, Menu, Button, Dropdown, Badge } from 'antd';
import {
  BellOutlined,
  QuestionCircleOutlined,
  UploadOutlined,
  DownloadOutlined,
  DownOutlined,
} from '@ant-design/icons';
import DivisionsModule from './DivisionsModule';
import './Layout.css';

import logoBlanco from '../assets/images/logo-blanco.png';
import logo from '../assets/images/logo.png';
import groupIcon from '../assets/images/group.png';
import maskGroupIcon from '../assets/images/mask-group.png';

const { Header, Content, Sider } = Layout;


const AppLayout = () => {
  const [activeTab, setActiveTab] = useState('divisiones');
  const [selectedMenu, setSelectedMenu] = useState('organization');
  const [currentScreen, setCurrentScreen] = useState('organization');
  const [openCreateDivision, setOpenCreateDivision] = useState(null);

  const userMenu = {
    items: [
      { key: 'profile', label: 'Perfil' },
      { key: 'settings', label: 'Configuración' },
      { type: 'divider' },
      { key: 'logout', label: 'Cerrar Sesión' },
    ],
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header className="Mandü-header">
        <div className="header-left">
          <div className="Mandü-logo">
            <img src={logoBlanco} alt="Logo Blanco" style={{ height: '40px' }} />
          </div>
          <Menu
            mode="horizontal"
            className="header-menu"
            selectedKeys={[selectedMenu]}
            theme="dark"
            onClick={({ key }) => {
            if (key === 'dashboard') {
                setSelectedMenu('dashboard');
                setCurrentScreen('dashboard');
                return;
            }

            if (key === 'organization') {
                setSelectedMenu('organization');
                setCurrentScreen('organization');
                return;
            }

            if (key === 'models-overview' || key === 'models-config') {
                setSelectedMenu('models');
                setCurrentScreen('models');
                return;
            }

            if (key === 'tracking-general' || key === 'tracking-report') {
                setSelectedMenu('tracking');
                setCurrentScreen('tracking');
                return;
            }
            }}
            items={[
                {
                key: 'dashboard',
                label: 'Dashboard',
                },
                {
                key: 'organization',
                label: 'Organización',
                },
                {
                key: 'models',
                label: (
                    <span className="menu-label-with-arrow">
                    Modelos <DownOutlined className="menu-arrow" />
                    </span>
                ),
                children: [
                    { key: 'models-overview', label: 'Resumen' },
                    { key: 'models-config', label: 'Configuración' },
                ],
                },
                {
                key: 'tracking',
                label: (
                    <span className="menu-label-with-arrow">
                    Seguimiento <DownOutlined className="menu-arrow" />
                    </span>
                ),
                children: [
                    { key: 'tracking-general', label: 'General' },
                    { key: 'tracking-report', label: 'Reportes' },
                ],
                },
            ]}
            />
        </div>
        <div className="header-right">
          <Button type="text" className="icon-btn">
            <img src={groupIcon} alt="Search" style={{ height: '20px', width: '20px' }} />
          </Button>
          <Button type="text" icon={<QuestionCircleOutlined />} className="icon-btn" />
          <Badge count={3}>
            <Button type="text" icon={<BellOutlined />} className="icon-btn" />
          </Badge>
          <Dropdown menu={userMenu} trigger={['click']}>
            <Button type="text" className="user-menu">
                <img src={maskGroupIcon} alt="User" style={{ height: '32px', width: '32px', borderRadius: '50%' }} />
                <span>Administrador</span>
                <DownOutlined style={{ fontSize: '10px', marginLeft: '6px' }} />
            </Button>
            </Dropdown>
          <div className="Mandü-logo-right">
            <img src={logo} alt="Logo" style={{ height: '24px' }} />
          </div>
        </div>
      </Header>

      <Layout>
        <Content className="app-content">
          {currentScreen === 'organization' && (
            <>
                <div className="organization-header">
                <h2 style={{ margin: 0 }}>Organización</h2>
                </div>

                <div className="tabs-section">
                <div className="tabs-top-row">
                    <div className="main-tabs">
                    <button
                        className={`tab-button ${activeTab === 'divisiones' ? 'active' : ''}`}
                        onClick={() => setActiveTab('divisiones')}
                    >
                        Divisiones
                    </button>
                    <button
                        className={`tab-button ${activeTab === 'colaboradores' ? 'active' : ''}`}
                        onClick={() => setActiveTab('colaboradores')}
                    >
                        Colaboradores
                    </button>
                    </div>

                    <div className="top-action-buttons">
                    <Button
                        className="top-square-btn"
                        onClick={() => openCreateDivision?.()}
                        >+</Button>
                    <Button className="top-icon-btn" icon={<UploadOutlined />} />
                    <Button className="top-icon-btn" icon={<DownloadOutlined />} />
                    </div>
                </div>
                </div>

                {activeTab === 'divisiones' && (
                <DivisionsModule onRegisterCreateAction={setOpenCreateDivision} />
                )}
                {activeTab === 'colaboradores' && (
                <div className="empty-tab">
                    <p>Sección de Colaboradores - Próximamente</p>
                </div>
                )}
            </>
            )}

            {currentScreen === 'dashboard' && (
            <div className="empty-tab">
                <p>Dashboard - Próximamente</p>
            </div>
            )}

            {currentScreen === 'models' && (
            <div className="empty-tab">
                <p>Modelos - Próximamente</p>
            </div>
            )}

            {currentScreen === 'tracking' && (
            <div className="empty-tab">
                <p>Seguimiento - Próximamente</p>
            </div>
            )}
    
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
