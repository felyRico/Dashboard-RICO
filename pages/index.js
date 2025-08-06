import Link from 'next/link'
import { Layout, Menu} from 'antd'

const { Header, Content, Footer } = Layout

export default function Home() {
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
      <Content style={{ padding: '50px' }}>
<div style={{ background: '#fff', padding: '24px', minHeight: '280px' }}>
  <h1>Hi.</h1>
  <img 
    src="https://media1.tenor.com/m/Z71Ll5DOe3EAAAAd/mambo-dudidam.gif" 
    alt="Mambo Dudidam" 
    style={{ maxWidth: '100%', height: 'auto', marginBottom: '16px' }}
  />
</div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        ©2025 RICO'S PROFILE
      </Footer>
    </Layout>
  )
}