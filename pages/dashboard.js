import { useEffect } from "react";
import Link from "next/link";
import {
  Layout,
  Menu,
  Card,
  Typography,
  Space,
  Button,
  Avatar,
  message,
} from "antd";
import {
  UserOutlined,
  IdcardOutlined,
  BookOutlined,
  StarOutlined,
  LogoutOutlined,
  ProfileOutlined,
} from "@ant-design/icons";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

export default function Dashboard() {
  useEffect(() => {
    message.success("Welcome to your Student Dashboard!");
  }, []);

  const student = {
    fullName: "Rico, the Loser",
    id: "S1234567",
    semester: "2",
    gpa: "erm idk",
    active: true,
    avatarUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Ider-SV-UAIGXyYVFv0V9FQHsQJoNfPxBA&s",
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Header>
        <div style={{ float: "left", color: "#fff", fontSize: 18 }}>
          SMK Tri Ratna
        </div>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["dashboard"]}>
          <Menu.Item key="home">
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="dashboard">Dashboard</Menu.Item>
          <Menu.Item key="profile">
            <Link href="/profil">Profile</Link>
          </Menu.Item>
        </Menu>
      </Header>

      <Content style={{ padding: "24px 50px" }}>
        <Card style={{ maxWidth: 600, margin: "0 auto" }}>
          <Space direction="vertical" size="large" style={{ width: "100%" }}>
            <Space align="center">
              <Avatar
                size={64}
                icon={<UserOutlined />}
                src={student.avatarUrl}
              />
              <Title level={2} style={{ margin: 0 }}>
                {student.fullName}
              </Title>
            </Space>

            <Space direction="vertical" size="small">
              <Text>
                <IdcardOutlined /> Student ID: <strong>{student.id}</strong>
              </Text>
              <Text>
                <BookOutlined /> Semester: <strong>{student.semester}</strong>
              </Text>
              <Text>
                <StarOutlined /> GPA: <strong>{student.gpa}</strong>
              </Text>
              <Text>
                Status:{" "}
                <strong style={{ color: student.active ? "green" : "red" }}>
                  {student.active ? "Active" : "Inactive"}
                </strong>
              </Text>
            </Space>

            <Space size="middle">
              <Link href="/profil" passHref>
                <Button type="primary" icon={<ProfileOutlined />}>
                  View Profile
                </Button>
              </Link>
              <Button type="default" icon={<LogoutOutlined />}>
                Log Out
              </Button>
            </Space>
          </Space>
        </Card>
      </Content>

          <Footer style={{ textAlign: "center" }}>
        © 2025 RICO'S PROFILE
      </Footer>
    </Layout>
  );
}