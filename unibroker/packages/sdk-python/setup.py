from setuptools import setup, find_packages

setup(
    name="unibroker",
    version="1.0.0",
    description="UniBroker Gateway Python SDK for Indian Stockbroker Integrations",
    author="UniBroker Team",
    packages=find_packages(),
    install_requires=[
        "requests>=2.28.0",
        "urllib3>=1.26.0"
    ],
    python_requires=">=3.8",
)
