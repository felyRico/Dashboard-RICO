import React, { useEffect } from 'react';
import Link from 'next/link';
import { Layout, Typography, Card, Space, Button, Avatar, message, Menu } from 'antd';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function Profil() {
  useEffect(() => {
    message.success('Welcome to your profile page!');
  }, []);

  return (
    <Layout>
      <Header>
              <div style={{ float: "left", color: "#fff", fontSize: 18 }}>
                SMK Tri Ratna
              </div>
              <Menu theme="dark" mode="horizontal">
                <Menu.Item key="1">
                  <Link href="/">Home</Link>
                </Menu.Item>
                          <Menu.Item key="2">
                  <Link href="/dashboard">Dashboard</Link>
                </Menu.Item>
                <Menu.Item key="3">
                  <Link href="/profil">Profile</Link>
                </Menu.Item>
              </Menu>
            </Header>
      <Content style={{ padding: '50px', display: 'flex', justifyContent: 'center' }}>
        <Card style={{ width: 400 }}>
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            <Space align="center" size="large">
              <Avatar size={64} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Ider-SV-UAIGXyYVFv0V9FQHsQJoNfPxBA&s" />
              <Title level={4} style={{ margin: 0 }}>Rico, the Loser</Title>
            </Space>

            <Space direction="vertical" size="small">
              <Text><strong>Class:</strong> 11 RPL</Text>
              <Text><strong>Major:</strong> Computer Science</Text>
              <Text><strong>Hobbies:</strong> Msusic, Photography, and Walking</Text>
            </Space>

            <Space size="middle">
              <Button type="primary">Edit</Button>
              <Button type="danger">Logout</Button>
            </Space>
          </Space>
        </Card>
      </Content>
      <Footer style={{ textAlign: 'center' }}>©2025 RICO'S PROFILE</Footer>
    </Layout>
  );
}