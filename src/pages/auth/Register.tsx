import { Box, Button, Card, Flex, Link as RadixLink, Text, TextField } from '@radix-ui/themes';
import { useState, type JSX } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/auth.hook';
import { useToast } from '../../features/toast';

const Register = (): JSX.Element => {
	const [name, setName] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const { signUp } = useAuth();
	const navigate = useNavigate();
	const { showToast } = useToast();

	const handleSubmit = async (): Promise<void> => {
		setError('');
		if (!name || !email || !password) {
			setError('All fields are required.');
			return;
		}

		const res = await signUp({ name, email, password });
		if (res.error) {
			showToast({
				title: 'User Registeration Error',
				description: res.error.message,
				variant: 'error'
			});
			return;
		}

		showToast({
			title: 'User Registeration Successful',
			description: `Welcome to Resiliate. Please confirm your email to continue.`,
			variant: 'success'
		});

		navigate('/login', { replace: true });
	};

	return (
		<Flex width="100%" align={'center'} justify={'center'}>
			<Box width="360px">
				<Card size="3">
					<Text as="div" size="4" weight="medium">
						Create Account
					</Text>
					<Text as="p" size="1" mb="6">
						Sign up to manage your company's vendors
					</Text>
					<Text as="p" size="2" mb="1">
						Full Name
					</Text>
					<TextField.Root
						variant="soft"
						placeholder="John Doe"
						value={name}
						onChange={e => setName(e.target.value)}
						color={error && !name ? 'red' : 'indigo'}
					/>
					<Text as="p" size="2" mb="1" mt="4">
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
					<Flex mt="6">
						<Button style={{ flex: 1 }} onClick={handleSubmit}>
							Sign Up
						</Button>
					</Flex>
					{error && (
						<Text color="red" size="2">
							{error}
						</Text>
					)}
					<Flex justify="center">
						<RadixLink asChild size="2" mt="4">
							<RouterLink to="/login">Already have an account? Sign in</RouterLink>
						</RadixLink>
					</Flex>
				</Card>
			</Box>
		</Flex>
	);
};

export default Register;
