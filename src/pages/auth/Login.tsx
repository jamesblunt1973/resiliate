import { Box, Button, Card, Flex, Link as RadixLink, Text, TextField } from '@radix-ui/themes';
import { useState, type JSX } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/auth.hook';
import { useToast } from '../../features/toast';

const Login = (): JSX.Element => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const { signIn } = useAuth();
	const location = useLocation();
	const navigate = useNavigate();
	const { showToast } = useToast();

	const redirectTo = location.state?.redirectTo || '/';

	const handleSubmit = async (): Promise<void> => {
		setError('');
		if (!email || !password) {
			setError('All fields are required.');
			return;
		}

		const res = await signIn({ email, password });
		if (res.error) {
			showToast({
				title: 'Login Error',
				description: res.error.message,
				variant: 'error'
			});
			return;
		}

		showToast({
			title: 'Login Successful',
			description: `Welcome back ${res.user?.name}`,
			variant: 'success'
		});

		navigate(redirectTo, { replace: true });
	};

	return (
		<Flex width="100%" align={'center'} justify={'center'}>
			<Box width="360px">
				<Card size="3">
					<Text as="div" size="4" weight="medium">
						Sign In
					</Text>
					<Text as="p" size="1" mb="6">
						Enter your credentials to access your account
					</Text>
					<Text as="p" size="2" mb="1">
						Email
					</Text>
					<TextField.Root
						variant="soft"
						placeholder="you@company.com"
						value={email}
						onChange={e => setEmail(e.target.value)}
						color={error && !email ? 'red' : 'indigo'}
					/>
					<Text as="p" size="2" mb="1" mt="4">
						Password
					</Text>
					<TextField.Root
						type="password"
						variant="soft"
						placeholder="••••••••"
						value={password}
						onChange={e => setPassword(e.target.value)}
						color={error && !password ? 'red' : 'indigo'}
					/>
					<Flex justify="end" my="4">
						<RadixLink asChild size="2">
							<RouterLink to="/forgot-password">Forgot your password?</RouterLink>
						</RadixLink>
					</Flex>
					<Flex>
						<Button style={{ flex: 1 }} onClick={handleSubmit}>
							Sign In
						</Button>
					</Flex>
					{error && (
						<Text color="red" size="2">
							{error}
						</Text>
					)}
					<Flex justify="center">
						<RadixLink asChild size="2" mt="4">
							<RouterLink to="/register">
								Don't have an account yet? Sign up
							</RouterLink>
						</RadixLink>
					</Flex>
				</Card>
			</Box>
		</Flex>
	);
};

export default Login;
